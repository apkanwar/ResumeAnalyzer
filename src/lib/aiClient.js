import OpenAI from "openai";

export function makeAIClient() {
    const apiKey = process.env.GROQ_API_KEY || process.env.NEXT_PUBLIC_GROQ_API_KEY;
    if (!apiKey) {
        throw new Error("Missing GROQ_API_KEY");
    }

    return new OpenAI({
        apiKey,
        baseURL: "https://api.groq.com/openai/v1",
    });
}

export async function createJsonChatCompletion(client, params) {
    try {
        return await client.chat.completions.create({
            ...params,
            response_format: { type: "json_object" },
        });
    } catch (error) {
        if (!isProviderJsonValidationError(error)) {
            throw error;
        }

        const { response_format: _responseFormat, ...retryParams } = params;
        console.warn("[aiClient] JSON-mode validation failed; retrying without provider JSON mode.");
        return await client.chat.completions.create({
            ...retryParams,
            messages: [
                ...(params.messages || []),
                {
                    role: "user",
                    content: [
                        "Your previous response failed JSON validation.",
                        "Return exactly one valid JSON object.",
                        "Use double quotes for all keys and string values.",
                        "Do not include markdown, prose, code fences, or trailing commas.",
                    ].join(" "),
                },
            ],
        });
    }
}

export function parseJsonObjectFromCompletion(completion, fallback = {}) {
    const content = completion?.choices?.[0]?.message?.content || "{}";
    return parseJsonObject(content, fallback);
}

function isProviderJsonValidationError(error) {
    const status = Number(error?.status || error?.response?.status);
    const body = error?.error || error?.response?.data || {};
    const message = [
        error?.message,
        body?.message,
        body?.error?.message,
        body?.failed_generation,
    ].filter(Boolean).join(" ");

    return status === 400 && /failed to validate json|failed_generation|json validation/i.test(message);
}

function parseJsonObject(input, fallback = {}) {
    if (!input) return fallback;
    const trimmed = String(input).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
    try {
        const parsed = JSON.parse(trimmed);
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : fallback;
    } catch (_) {
        const extracted = extractFirstJsonObject(trimmed);
        if (!extracted) return fallback;
        try {
            const parsed = JSON.parse(extracted);
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : fallback;
        } catch (_) {
            return fallback;
        }
    }
}

function extractFirstJsonObject(input) {
    let start = -1;
    let depth = 0;
    let inString = false;
    let escaped = false;

    for (let i = 0; i < input.length; i += 1) {
        const ch = input[i];
        if (start === -1) {
            if (ch === "{") {
                start = i;
                depth = 1;
            }
            continue;
        }

        if (escaped) {
            escaped = false;
            continue;
        }
        if (ch === "\\") {
            escaped = inString;
            continue;
        }
        if (ch === "\"") {
            inString = !inString;
            continue;
        }
        if (inString) continue;

        if (ch === "{") depth += 1;
        if (ch === "}") depth -= 1;
        if (depth === 0) {
            return input.slice(start, i + 1);
        }
    }

    return null;
}
