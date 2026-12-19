# Model Selection

Choose the right Gemini model for your task.

## Available Models

The MCP server asks Gemini through Antigravity CLI (`agy`). Defaults depend on the tool:

| Tools | Default Model | ID |
|-------|---------------|----|
| `ask-gemini`, `brainstorm` | Gemini Neon (High) | `gemini-4-neon-high` |
| `live-pass`, `screen-review` | Gemini Helium (Medium) | `gemini-helium-medium` |

Four families are available (IDs checked with agy 1.6.0). Pick a tier by its suffix:

| Family | IDs | Antigravity plans | Best for |
|--------|-----|-------------------|----------|
| Neon | `gemini-4-neon-{low,medium,high,xhigh}` | paid Google AI Pro, Google AI Ultra, Enterprise | Coding, code review, analysis and brainstorming |
| Carbon | `gemini-4-carbon-{low,medium,high}` | paid Google AI Pro, Google AI Ultra, Enterprise | The hardest architecture, security and long-horizon questions |
| Helium | `gemini-helium-{low,medium,high,xhigh}` | all | UI passes, everyday work and quick tasks |
| Hydrogen | `gemini-4-hydrogen-{low,medium,high,xhigh}` | all | Everyday work when Helium isn't listed yet |

Google lists Gemini Argon, 3.8 Flash and 3.1 Pro for Enterprise accounts only.

Availability depends on your Antigravity CLI version and account, so run `agy models` before selecting a model; see Google's [model availability](https://antigravity.google/docs/models/). The MCP server does not automatically fall back.

See Google's announcements for [Gemini Neon](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/), [Gemini Carbon](https://antigravity.google/blog/gemini-4-carbon-in-google-antigravity/), [Gemini Helium](https://antigravity.google/blog/gemini-helium-in-google-antigravity/) and [Gemini Hydrogen](https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/).

## Setting Models

You can ask in natural language (e.g. "...using gemini helium"), or pass the exact model ID in the `model` argument.

### Use IDs, Not Labels

`agy models` prints an ID and a label on each line. Pass the ID. Google changes labels without notice: "Gemini 4 Carbon (High)" became "Gemini Carbon (High)", and agy stopped accepting the old label, while `gemini-4-carbon-high` kept working.

### Per Request
```
/ask-gemini prompt:@file.js review this architecture model:"gemini-4-carbon-high"
/ask-gemini prompt:@file.js review this implementation model:"gemini-4-neon-xhigh"
/ask-gemini prompt:@file.js quick review model:"gemini-helium-low"
```

### When a Default Is Unavailable

On a free plan, or when `agy models` does not list the default, choose an ID it does list:

```
/ask-gemini prompt:@file.js review this implementation model:"gemini-helium-high"
/brainstorm prompt:Suggest ways to simplify this architecture model:"gemini-4-hydrogen-high"
```

### Reasoning Effort

The tier in an ID is its reasoning effort, so choose the tier in `model` rather than adding a separate `effort` value. `effort` only works with a bare ID, such as `model:"gemini-4-neon" effort:"xhigh"`; agy rejects it for a tiered ID. Prefer a tiered ID, because Google can change the tier a bare ID resolves to.

## Saving Quota

Gemini models share one weekly Antigravity quota, and each call uses it in proportion to its token cost. `agy usage` shows what is left. Helium and lower tiers make it last longer.

## Recommendations

- **Code Review**: `gemini-4-neon-high`
- **Brainstorming**: `gemini-4-neon-high`
- **Architecture Analysis**: `gemini-4-neon-high`, or `gemini-4-carbon-high` for the hardest questions
- **Security Audit**: `gemini-4-carbon-high`
- **Live UI Passes and Screen Reviews**: `gemini-helium-medium`
- **Documentation**: `gemini-helium-medium`
- **Quick Fixes**: `gemini-helium-low`
