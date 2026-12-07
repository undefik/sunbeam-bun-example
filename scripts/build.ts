import $ from "@david/dax";
import { Glob } from "bun";
import fs from "node:fs";
const startTime = performance.now();
// important constants
const extName = $.path(process.cwd()).basename();
const entrypoint = "src/main.ts";
const distFile = `dist/${extName}`;

$.logStep("Generating commands list");
const glob = new Glob("src/commands/*.ts").scanSync();

const commands = Array.from(glob).map(f => f.replace("src/commands/", ""));

const imports = commands.map(f => `import ${f.replace(".ts", "")} from "../commands/${f}";`).join("\n");
const exportList = `export default [${commands.map(f => f.replace(".ts", "")).join(", ")}] as const satisfies Array<CommandDef>;`;
fs.mkdirSync("./src/generated", {recursive: true});
fs.writeFileSync("./src/generated/commands.ts", `import type {CommandDef} from "../types/sunbeam";\n${imports}\n\n${exportList}\n`);
$.logStep("Building extension")
await $`bun build --outfile ${distFile} --compile ${entrypoint}`;
const endTime = performance.now(); 
const duration = ((endTime - startTime) / 1000).toFixed(2);
$.logStep(`Build completed in ${duration} seconds`);