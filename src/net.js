// Two players, one battle: filled in later in this file's life. See docs/dev.md.
export class Net { constructor(app) { this.app = app; } async host() { throw new Error('Rooms are not open yet.'); } async join() { throw new Error('Rooms are not open yet.'); } leave() { this.app.net = null; } }
