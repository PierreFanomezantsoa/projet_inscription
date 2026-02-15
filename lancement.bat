@echo off
REM Lancer le backend
cd "D:\stage L2 et L3 GB\Stage_L2\Aide projet  , code\Back"
start cmd /k "node app.js"

REM Lancer le frontend
cd "D:\stage L2 et L3 GB\Stage_L2\Aide projet  , code\Front\inscription"
start cmd /k "npm run serve"

echo Les serveurs Frontend et Backend ont été démarrés !
pause
