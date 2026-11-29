# Gestor d'incidències (IA2)

SPA amb JavaScript i Vite.

## Execució

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Comprovacions i versions

### E01 (v0.1.0)

| Comprovació | Resultat |
|---|---|
| Es mostren les dades de mostra 
| Amb la llista buida surt el missatge 
| Un títol amb `<b>etiquetes</b>` es mostra com a text 


### E02 (v0.2.0)

| Comprovació | Resultat |
|---|---|
| Llistat, detall i retorn 
| Botons Enrere i Endavant 
| URL directa a #/incidencies/inc-2 i recàrrega 
| ID inexistent i ruta inexistent mostren missatge i retorn 


### E03 (v0.3.0)

| Comprovació | Resultat |
|---|---|
| Alta vàlida 
| Camps buits o només amb espais: errors i valors conservats 
| Edició: es conserven ID i data
| Cancel·lar no modifica dades 
| Canvi de fitxa i de mode alta/edició
| Ús amb teclat 


### E04 (v0.4.0)

| Comprovació | Resultat |
|---|---|
| Eliminar i cancel·lar la confirmació 
| Filtre per cada estat 
| Editar una coincidència del filtre 
| Eliminar-les totes 
| Després de navegar, una acció només s'executa una vegada 