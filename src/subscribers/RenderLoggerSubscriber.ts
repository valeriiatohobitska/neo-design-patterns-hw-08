import { RenderEventSubscriber } from "../interfaces/RenderEventSubscriber";
import { RenderContext } from "../interfaces/RenderContext";

export class RenderLoggerSubscriber implements RenderEventSubscriber {
  update(context: RenderContext): void {
    const type = context.type;
    const content = context.content;
    const len = content.length;
    console.log(`[Log] Rendered ${type} (${len} chars)`);
  }
}
