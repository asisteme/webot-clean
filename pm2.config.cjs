module.exports = {
  apps: [
    {
      name: 'bolt',
      script: 'npx',
      args: 'wrangler pages dev ./build/client --binding GROQ_API_KEY= --binding HuggingFace_API_KEY= --binding OPENAI_API_KEY=${process.env.OPENAI_API_KEY} --binding ANTHROPIC_API_KEY=${process.env.ANTHROPIC_API_KEY} --binding GITHUB_TOKEN=${process.env.GITHUB_TOKEN} --binding OPEN_ROUTER_API_KEY= --binding GOOGLE_GENERATIVE_AI_API_KEY= --binding OLLAMA_API_BASE_URL= --binding OPENAI_LIKE_API_BASE_URL= --binding TOGETHER_API_BASE_URL= --binding DEEPSEEK_API_KEY= --binding OPENAI_LIKE_API_KEY= --binding TOGETHER_API_KEY= --binding HYPERBOLIC_API_KEY= --binding HYPERBOLIC_API_BASE_URL= --binding MISTRAL_API_KEY= --binding COHERE_API_KEY= --binding LMSTUDIO_API_BASE_URL= --binding XAI_API_KEY= --binding PERPLEXITY_API_KEY= --binding AWS_BEDROCK_CONFIG= --binding VITE_LOG_LEVEL= --binding VITE_GITHUB_ACCESS_TOKEN=${process.env.GITHUB_TOKEN} --binding VITE_GITHUB_TOKEN_TYPE=classic --binding VITE_NETLIFY_ACCESS_TOKEN= --binding DEFAULT_NUM_CTX= --ip 0.0.0.0 --port 5173 --no-show-interactive-dev-session',
      env: {
        NODE_ENV: 'production',
      },
      env_production: {
        NODE_ENV: 'production',
      },
      exec_mode: 'fork',
      instances: 1,
      cwd: '/home/app/bolt.diy',
      watch: false,
      autorestart: true,
    },
  ],
};
