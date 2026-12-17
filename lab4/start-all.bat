@echo off
start "Books Service (3001)" cmd /k "cd /d %~dp0books-service && node index.js"
start "Orders Service (3002)" cmd /k "cd /d %~dp0orders-service && node index.js"
start "Users Service (3003)" cmd /k "cd /d %~dp0users-service && node index.js"
