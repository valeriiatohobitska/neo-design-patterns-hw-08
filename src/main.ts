import { Title } from "./components/Title";
import { TextBlock } from "./components/TextBlock";
import { List } from "./components/List";
import { RendererFactory } from "./factories/RendererFactory";
import { DocBuilder } from "./facade/DocBuilder";

import { RenderLoggerSubscriber } from "./subscribers/RenderLoggerSubscriber";
import { SummaryCollector } from "./subscribers/SummaryCollector";
import { PerformanceSubscriber } from "./subscribers/PerformanceSubscriber";
import { RenderEventPublisher } from "./RenderEventPublisher";

const logger = new RenderLoggerSubscriber();
const summary = new SummaryCollector();
const perf = new PerformanceSubscriber();

RenderEventPublisher.subscribe(logger);
RenderEventPublisher.subscribe(summary);
RenderEventPublisher.subscribe(perf);

const format = "markdown";
const renderer = RendererFactory.create(format);
const builder = new DocBuilder();

builder.addComponent(new Title("Структурні патерни"));
builder.addComponent(new TextBlock("Це текст про структурні патерни."));
builder.addComponent(new List(["Adapter", "Bridge"], false));

const output = builder.build(renderer);

console.log("\n Rendered Output:\n");
console.log(output);

summary.printSummary();
perf.printTotalTime();
