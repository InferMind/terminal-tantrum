import * as vscode from 'vscode';
import * as path from 'path';

// Using commonjs require for play-sound
const player = require('play-sound')({});

export function activate(context: vscode.ExtensionContext) {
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

function playTantrumSound(context: vscode.ExtensionContext) {
    const config = vscode.workspace.getConfiguration('terminalTantrum');
    let audioPath = config.get<string>('audioFilePath');

    if (!audioPath || audioPath.trim() === '') {
        // Fallback to default sound inside the extension media folder
        audioPath = path.join(context.extensionPath, 'media', 'tantrum.wav');
    }

    // Play the audio
    player.play(audioPath, (err: any) => {
        if (err) {
            console.error(`Failed to play tantrum sound:`, err);
            vscode.window.showErrorMessage(`Terminal Tantrum: Could not play audio. ${err.message || String(err)}`);
        }
    });
}

export function deactivate() { }
