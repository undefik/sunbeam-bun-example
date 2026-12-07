import {Command} from "@cliffy/command";

import {type CommandDef, type Manifest, type Payload} from "./types/sunbeam"

import commands from "./generated/commands";

const manifest: Manifest = {
    title: "hello",
    description: "hello world",
    commands: commands as Omit<CommandDef, "action">[],
} as const satisfies Manifest;

await new Command()
    .argument("[payload:string]", "Sunbeam payload")
    .action(async (_, payload) => {
        if(!payload) {
            console.log(JSON.stringify(manifest, null, 2));
            return;
        }
        const data = JSON.parse(payload) as Payload;
        const command = commands.find(c => c.name === data.command);
        if(!command) {
            console.error(`Command not found: ${data.command}`);
            return;
        }
        await command.action(data);
    }).parse();