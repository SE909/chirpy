# TP 3 — Chirpy

La branche 3 contient le frontend du TP. Le backend du cours se lance dans un dossier séparé. Sa version decbe63 fournit déjà la lecture, la création et les likes. Le fichier backend-tp3.patch ajoute la suppression, l’édition et les favoris.

## Démarrer le serveur

Depuis le dossier chirpy, dans PowerShell :

~~~powershell
git clone https://github.com/REACT2627/backend.git ../chirpy-backend
cd ../chirpy-backend
git switch --detach decbe63
git apply ../chirpy/backend-tp3.patch
npm ci
$env:DELAY_MS = '400'
npm run dev
~~~

Si le backend est déjà installé et que le patch est appliqué, lance simplement npm run dev dans ce dossier. Le backend garde les modifications en mémoire. Elles survivent à F5 et sont réinitialisées au redémarrage du serveur.

## Démarrer le frontend

Dans un second terminal PowerShell, depuis chirpy :

~~~powershell
$base = 'http://localhost:3001'
$login = Invoke-RestMethod "$base/auth/login" -Method Post -ContentType 'application/json' -Body '{"username":"alice","password":"alice123"}'
@("VITE_API_URL=$base", "VITE_DEV_TOKEN=$($login.token)") | Set-Content -Encoding utf8 .env.local
npm ci
npm run dev -- --strictPort
~~~

- http://localhost:5173/ ouvre le fil TanStack Query.
- http://localhost:5173/?effects ouvre la version de démonstration avec useEffect, chargement, erreur et annulation.
- Lance npm run build et npm run lint pour vérifier le frontend.
