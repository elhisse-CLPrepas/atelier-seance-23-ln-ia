@echo off
setlocal
cd /d "%~dp0"
title Atelier S23 - LN-IA
:menu
cls
echo Atelier S23 - Vendredi 11 decembre 2026
echo.
echo 1. Ouvrir la version hors ligne (sans installation)
echo 2. Installer les dependances (npm ci, acces Internet)
echo 3. Visualiser en local (serveur de developpement)
echo 4. Reconstruire et controler (build puis check)
echo 5. Visualiser la version compilee (preview)
echo 0. Quitter
echo.
choice /c 123450 /n /m "Votre choix : "
if errorlevel 6 exit /b 0
if errorlevel 5 goto preview
if errorlevel 4 goto check
if errorlevel 3 goto dev
if errorlevel 2 goto install
if not exist "dist\ouvrir-sans-installation.html" goto absent
start "" "%~dp0dist\ouvrir-sans-installation.html"
goto menu
:install
call :node
if errorlevel 1 goto retour
call npm.cmd ci
goto resultat
:dev
call :dependencies
if errorlevel 1 goto retour
echo Arret du serveur : Ctrl+C. Adresse : http://127.0.0.1:5173
call npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort --open
goto resultat
:check
call :dependencies
if errorlevel 1 goto retour
call npm.cmd run build
if errorlevel 1 goto resultat
call npm.cmd run check
goto resultat
:preview
call :dependencies
if errorlevel 1 goto retour
if not exist "dist\index.html" goto absent
echo Arret du serveur : Ctrl+C. Adresse : http://127.0.0.1:4173
call npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort --open
goto resultat
:node
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js manque. Installer Node.js 22.12 ou plus recent.
  exit /b 1
)
where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo npm manque. Verifier l'installation de Node.js.
  exit /b 1
)
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22 || a===22 && b>=12 ? 0 : 1)"
if errorlevel 1 (
  echo Node.js 22.12 ou plus recent est requis.
  exit /b 1
)
exit /b 0
:dependencies
call :node
if errorlevel 1 exit /b 1
if not exist "node_modules\vite\bin\vite.js" (
  echo Dependances absentes. Utiliser le choix 2.
  exit /b 1
)
exit /b 0
:absent
echo Version compilee absente. Utiliser le choix 4.
goto retour
:resultat
if errorlevel 1 (echo ECHEC : consulter le message ci-dessus.) else (echo Commande terminee sans erreur.)
:retour
pause
goto menu
