/* =====================================================================
   PROJEKTE
   Neues Projekt = einfach ein weiteres Objekt in dieses Array einfügen.
   Layout passt sich automatisch an.
   ===================================================================== */

export type ProjectStatus =
  | 'In Weiterentwicklung'
  | 'Laufende Entwicklung'
  | 'Aktiv'
  | 'Abgeschlossen'
  | 'Geplant';

export type Project = {
  name: string;
  description: string;
  /** weiterführende Details, Stichpunkte */
  details?: string[];
  tech: string[];
  status: ProjectStatus;
  /** optional: GitHub-Repo-Link */
  github?: string;
  /** optional: Live-Demo-Link */
  demo?: string;
  /** hebt das Projekt als großes Karten-Format hervor */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Berichtly',
    description:
      'Android-App für Tages- und Wochenberichte in der Ausbildung — lokal nutzbar, mit optionalem eigenem Server für Synchronisation über mehrere Geräte.',
    details: [
      'Tages- und Wochenberichte mit Profil, Betrieb und Ausbildungsdaten',
      'Offline-fähig auf dem Gerät; Sync über Berichtly Server',
      'Eigenes Linux-Backend mit REST-API, Auth und Mehrgeräte-Sync',
      'Betrieb selbst gehostet (Node.js, PostgreSQL, Nginx) — ohne Cloud-Zwang',
    ],
    tech: ['Kotlin', 'Android', 'Jetpack Compose', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: 'In Weiterentwicklung',
    github: 'https://github.com/Pizzakaufen/BerichtlyServer',
    featured: true,
  },
  {
    name: 'FiveM Development',
    description:
      'Entwicklung eigener FiveM-Ressourcen, Scripts und Systeme für Roleplay-Server. Schwerpunkt auf Lua, Server- und Client-Systemen, UI und Framework-Integration.',
    details: [
      'Eigene HUDs und NUI-Oberflächen',
      'Taser-System und weitere Gameplay-Systeme',
      'Serverfunktionen und Server-Client-Logik',
      'Framework-Integration mit ND_Core (kein ESX, kein QBCore)',
    ],
    tech: ['Lua', 'C#', 'FiveM', 'FXServer', 'ND_Core', 'NUI', 'HTML', 'CSS', 'JavaScript'],
    status: 'Laufende Entwicklung',
    featured: true,
  },
  {
    name: 'Weitere Arbeiten',
    description:
      'Neben den Hauptprojekten arbeite ich an kleineren Dingen aus denselben Bereichen: frühere FiveM-Ressourcen, Android-Projekte, Webprojekte, Serverprojekte und Systemoptimierungen.',
    details: [
      'Serververwaltung mit txAdmin und Pterodactyl',
      'Linux- und Raspberry-Pi-Setups',
      'macOS-Installationen mit OpenCore',
    ],
    tech: ['C#', '.NET', 'Lua', 'Linux', 'Raspberry Pi'],
    status: 'Laufende Entwicklung',
  },
];
