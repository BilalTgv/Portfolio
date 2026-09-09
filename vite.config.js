import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: change 'your-repo-name' to your actual GitHub repo name
// e.g. if your repo is github.com/yourname/portfolio, base should be '/portfolio/'
// If you're deploying to a custom domain or a username.github.io repo, set base to '/'
export default defineConfig({
  plugins: [react()],
  base: '/Portfolio/',
})
