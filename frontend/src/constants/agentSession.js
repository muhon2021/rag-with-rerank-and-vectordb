export const SESSION_NAME = 'OpenCode';

export const WHAT_IS_OPENCODE = {
  type: 'point',
  id: 'what-is-opencode',
  title: 'What is OpenCode',
  description: 'About 1.5 minutes',
  say: [
    'OpenCode is a free, open-source AI coding agent. It runs in your terminal, in a desktop app, or in your IDE, and it helps you build and manage software projects.',
    'Anomaly made it. The license is MIT.',
    'It works in a similar way to Claude Code or OpenAI Codex. The difference is you are not locked to one company.',
    'You pick the AI model, and OpenCode connects that model straight to your codebase.',
  ],
  points: [
    'Free, open-source AI coding agent.',
    'Runs in the terminal, a desktop app, or your IDE.',
    'Helps you build and manage software projects.',
    'Created by Anomaly. MIT license.',
    'Similar to Claude Code or OpenAI Codex, without locking you to one vendor.',
    'Connects the model you choose directly to your codebase.',
  ],
  links: [
    { label: 'opencode.ai', href: 'https://opencode.ai' },
    { label: 'GitHub', href: 'https://github.com/anomalyco/opencode' },
    { label: 'MIT license', href: 'https://github.com/anomalyco/opencode/blob/dev/LICENSE' },
  ],
};

export const HOW_TO_USE = {
  type: 'point',
  id: 'how-to-use',
  title: 'How it works',
  description: '',
  say: [
    'You open it on a project and say what you want in normal words. Plan explains first. Build edits the files and runs commands. You check the change.',
    'It runs in the terminal, a desktop app, or your editor. You can use Claude, GPT, Gemini, or a model on your own computer.',
    'You can point it at one file, switch models, and connect tools such as GitHub.',
    'Cursor is an editor with AI inside it. Claude Code is strong at coding, and it is built around Claude.',
    'OpenCode is open source. You pick the model, so you are not stuck with one company.',
    'Every developer should know it. The way you work stays the same when the model changes, and you still decide what code to keep.',
  ],
  links: [
    { label: 'OpenCode docs', href: 'https://opencode.ai/docs' },
    { label: 'Cursor', href: 'https://cursor.com' },
    { label: 'Claude Code', href: 'https://code.claude.com/docs/en/overview' },
    { label: 'GitHub', href: 'https://github.com/anomalyco/opencode' },
  ],
};

export const WHY_USEFUL = {
  type: 'point',
  id: 'why-useful',
  title: 'Why it is useful',
  description: 'About 1 minute',
  say: [
    'You are not renting one company’s model. You are choosing how you want to work.',
    'The same OpenCode runs in the terminal, in a desktop app, in the browser, and inside your editor.',
    'A new project can start with /init. Stay in Plan, answer its questions, then switch to Build and let it create the files.',
    'It also understands the language of the file. Open a TypeScript file and it starts the TypeScript language server, so it sees types and structure, not only text.',
    '22 million developers use it each month. Over 2 million use it each day.',
    'Over 220,000 GitHub stars and more than 1,000 contributors. The most-starred open-source AI coding agent on GitHub.',
    'Most people still use the terminal. The desktop app alone has over 2 million weekly users.',
  ],
  points: [
    'You pick the model and the place you work.',
    'Terminal, desktop app, browser, or the editor extension.',
    '/init scans a new project, asks a few questions, then Build creates the files.',
    'Language servers start for the file you open, such as TypeScript or Python.',
    'You still read the change before you keep it.',
  ],
  links: [
    { label: 'GitHub stars', href: 'https://github.com/anomalyco/opencode' },
    { label: 'Contributors', href: 'https://github.com/anomalyco/opencode/graphs/contributors' },
    { label: 'Desktop app', href: 'https://opencode.ai/desktop' },
    { label: 'Docs', href: 'https://opencode.ai/docs' },
  ],
};

export const HOW_TO_INSTALL = {
  type: 'point',
  id: 'how-to-install',
  title: 'How to install',
  description: 'About 1.5 minutes',
  say: [
    'On Mac or Linux, the curl install is the usual path. You can also run npm install -g opencode-ai. pnpm, Bun, and Yarn work too.',
    'On Windows, Git Bash or PowerShell is enough for this demo. OpenCode suggests WSL for the smoothest setup. Chocolatey, Scoop, and Docker are other options. Homebrew exists, but it updates less often.',
    'Check it with opencode --version. Then type opencode in a project folder.',
    'Desktop app: download the .exe, .dmg, or .deb from opencode.ai/download. Browser: opencode web. Editor: search OpenCode in the marketplace. The extension is from SST.',
  ],
  points: [
    'Mac or Linux: curl install, or npm install -g opencode-ai.',
    'Also works with pnpm, Bun, and Yarn.',
    'Windows: Git Bash or PowerShell. WSL is the smoother option.',
    'Check with opencode --version, then type opencode.',
    'Desktop: opencode.ai/download. Browser: opencode web.',
    'Editor: install the OpenCode extension from SST.',
  ],
};

export const MODELS = {
  type: 'point',
  id: 'models',
  title: 'Models',
  description: 'About 1.5 minutes',
  say: [
    'Type /models to switch. Big Pickle, MiniMax, and Nemotron are free to start. They are fine for learning. They can slow down when many people are using them. Do not paste private data into a free model.',
    'Type /connect to add your own key: OpenRouter, OpenAI, Anthropic, and others. The model name looks like provider/model, for example openai/gpt-5.',
    'Go is a monthly plan: about $5 the first month, then $10, for selected open models. Zen is pay as you go, when you want a model like Claude Haiku. Sign in at opencode.ai/auth, turn on billing, make a key, then /connect.',
    'OpenCode does not guess. It uses a model in this order: the flag you passed at startup, then opencode.json, then the model from your last session, then its own default.',
  ],
  points: [
    '/models switches the model. /connect adds your own API key.',
    'Free to try: Big Pickle, MiniMax, Nemotron. Good for practice, not for secrets.',
    'Go is a flat monthly plan. Zen is pay as you go.',
    'A model id is provider/model, such as openai/gpt-5.',
    'Pick order: startup flag, then config file, then last session, then the built-in default.',
    'In opencode.jsonc you can turn thinking levels on or off, such as low or high.',
  ],
};

export const AGENTS = {
  type: 'point',
  id: 'agents',
  title: 'Agents',
  description: 'About 1.5 minutes',
  say: [
    'An agent is a focused helper. It has its own instructions, its own model, and its own permission to touch files.',
    'You talk to primary agents directly. Press Tab to move between them. Build can edit and run commands. Plan is for thinking. It asks before it edits or runs a command.',
    'Sub-agents are helpers the main agent can call. Type @ to call one yourself. General can do several steps and can edit. Explore only searches and reads.',
    'Add your own in opencode.jsonc. A document agent can use a cheaper model. A code-reviewer agent can be set to subagent so it cannot rewrite the project. Low temperature keeps answers steady. Higher temperature varies more.',
  ],
  points: [
    'An agent is one job: its own prompt, model, and permissions.',
    'Tab switches primary agents. Build edits. Plan asks first.',
    '@ calls a sub-agent. General can change files. Explore only reads.',
    'Custom agents go in opencode.jsonc. Set mode to subagent when it should not lead the chat.',
    'Temperature near 0 stays precise. Closer to 1 varies more.',
    'You can turn an agent off with disabled: true.',
  ],
};

export const SKILLS_AND_CONTROL = {
  type: 'point',
  id: 'skills-and-control',
  title: 'Skills, tools, and cost',
  description: 'About 1.5 minutes',
  say: [
    'A skill is a folder with one file, SKILL.md. Write the steps once, for example how your team writes React. Put it in .opencode/skills. OpenCode sees the name first and loads the full steps only when the task needs them.',
    'MCP connects outside tools, such as Git or Notion. You add each one in the config, with a name. Every MCP you leave on adds extra text to every prompt, so enable only the ones you need.',
    'When the chat gets long and starts forgetting, type /compact. It keeps the goal and drops the old messages. Point at files with @ instead of asking it to scan the whole repo.',
    'To run a model on your own machine, use Ollama. Your data stays there, and the first reply is slow while it wakes up. Cloud models answer faster. Use a strong model for hard thinking and a cheaper one for small edits.',
  ],
  points: [
    'A skill is a folder plus SKILL.md. Store it in .opencode/skills.',
    'The full skill loads only when the task needs it.',
    'MCP adds tools like Git or Notion. Turn on only the ones you use.',
    '/compact shortens a long chat and keeps the goal.',
    'Use @file instead of asking it to read the whole project.',
    'Ollama runs a model on your computer. A cloud model is faster for coding.',
  ],
};

export const AGENT_SESSION_STEPS = [
  WHAT_IS_OPENCODE,
  WHY_USEFUL,
  HOW_TO_USE,
  HOW_TO_INSTALL,
  MODELS,
  AGENTS,
  SKILLS_AND_CONTROL,
];

export function getNextStepLabel(currentIndex) {
  if (currentIndex < 0 || currentIndex >= AGENT_SESSION_STEPS.length - 1) return null;
  return AGENT_SESSION_STEPS[currentIndex + 1].title;
}
