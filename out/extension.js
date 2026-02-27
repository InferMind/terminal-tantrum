"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const path = require("path");
// Using commonjs require for play-sound
const player = require('play-sound')({});
function activate(context) {
    console.log('Terminal Tantrum is now active!');
    // Listen for terminal shell execution end events (requires VS Code 1.93+)
    const disposable = vscode.window.onDidEndTerminalShellExecution(event => {
        // Checking if the command exited with an error (non-zero exit code)
        if (event.exitCode !== 0 && event.exitCode !== undefined) {
            playTantrumSound(context);
        }
    });
    context.subscriptions.push(disposable);
}
function playTantrumSound(context) {
    const config = vscode.workspace.getConfiguration('terminalTantrum');
    let audioPath = config.get('audioFilePath');
    if (!audioPath || audioPath.trim() === '') {
        // Fallback to default sound inside the extension media folder
        audioPath = path.join(context.extensionPath, 'media', 'tantrum.wav');
    }
    // Play the audio
    player.play(audioPath, (err) => {
        if (err) {
            console.error(`Failed to play tantrum sound:`, err);
            vscode.window.showErrorMessage(`Terminal Tantrum: Could not play audio. ${err.message || String(err)}`);
        }
    });
}
function deactivate() { }
//# sourceMappingURL=extension.js.map