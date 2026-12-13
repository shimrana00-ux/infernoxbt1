// apex-vdom-engine.ts
// MIT License © 2026 @shimrana00-ux

/**
 * VIRTUAL NODE DEFINITION
 */
export interface VNode {
  type: string | Function;
  props: Record<string, unknown> & { children?: VNode[] };
  dom?: HTMLElement | Text;
}

/**
 * HYPERSCRIPT BUILDER
 * Deterministic creation of vnodes without JSX transpilation bloat.
 */
export function h(
  type: string | Function,
  props: Record<string, unknown> | null,
  ...children: (VNode | string | number)[]
): VNode {
  const normalizedProps = props || {};
  const childNodes: VNode[] = children.map(child => {
    if (typeof child === 'object' && 'type' in child) {
      return child;
    }
    return {
      type: 'TEXT_NODE',
      props: { nodeValue: String(child), children: [] }
    };
  });

  return {
    type,
    props: {
      ...normalizedProps,
      children: childNodes
    }
  };
}

/**
 * DETERMINISTIC STATE MACHINE
 * Enforces unidirectional data flow and explicit transitions.
 */
export interface StateMachineConfig<S, A> {
  initialState: S;
  reducer: (state: S, action: A) => S;
  onTransition?: (state: S) => void;
}

export class StateMachine<S, A> {
  private currentState: S;
  private reducer: (state: S, action: A) => S;
  private subscribers: Array<(state: S) => void> = [];
  private isProcessing = false;
  private actionQueue: A[] = [];

  constructor(config: StateMachineConfig<S, A>) {
    this.currentState = config.initialState;
    this.reducer = config.reducer;
    if (config.onTransition) {
      this.subscribe(config.onTransition);
    }
  }

  public getState(): S {
    return this.currentState;
  }

  public dispatch(action: A): void {
    this.actionQueue.push(action);
    this.processQueue();
  }

  private processQueue(): void {
    if (this.isProcessing) return;
    this.isProcessing = true;

    while (this.actionQueue.length > 0) {
      const action = this.actionQueue.shift()!;
      const nextState = this.reducer(this.currentState, action);
      
      if (nextState !== this.currentState) {
        this.currentState = nextState;
        this.notify();
      }
    }

    this.isProcessing = false;
  }

  public subscribe(fn: (state: S) => void): () => void {
    this.subscribers.push(fn);
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== fn);
    };
  }

  private notify(): void {
    for (const sub of this.subscribers) {
      sub(this.currentState);
    }
  }
}

/**
 * DETERMINISTIC DOM RENDERER & DIFFING ENGINE
 * Performs minimal node mutations using structural equality checks.
 */
export class DOMRenderer {
  public render(vnode: VNode, container: HTMLElement): void {
    const rootDom = this.createDOM(vnode);
    container.innerHTML = '';
    container.appendChild(rootDom);
  }

  private createDOM(vnode: VNode): HTMLElement | Text {
    if (vnode.type === 'TEXT_NODE') {
      const textNode = document.createTextNode(String(vnode.props.nodeValue ?? ''));
      vnode.dom = textNode;
      return textNode;
    }

    const el = document.createElement(String(vnode.type));
    vnode.dom = el;

    this.updateProps(el, {}, vnode.props);

    const children = vnode.props.children || [];
    for (const child of children) {
      el.appendChild(this.createDOM(child));
    }

    return el;
  }

  public patch(container: HTMLElement, oldNode: VNode | undefined, newNode: VNode): void {
    if (!oldNode) {
      this.render(newNode, container);
      return;
    }

    if (this.isNodeChanged(oldNode, newNode)) {
      const newDom = this.createDOM(newNode);
      oldNode.dom?.parentNode?.replaceChild(newDom, oldNode.dom);
      return;
    }

    const dom = oldNode.dom;
    if (!dom || dom.nodeType === Node.TEXT_NODE) return;

    this.updateProps(dom as HTMLElement, oldNode.props, newNode.props);

    const oldChildren = oldNode.props.children || [];
    const newChildren = newNode.props.children || [];
    const maxLen = Math.max(oldChildren.length, newChildren.length);

    for (let i = 0; i < maxLen; i++) {
      const oldChild = oldChildren[i];
      const newChild = newChildren[i];

      if (!oldChild && newChild) {
        dom.appendChild(this.createDOM(newChild));
      } else if (oldChild && !newChild) {
        oldChild.dom?.parentNode?.removeChild(oldChild.dom);
      } else if (oldChild && newChild) {
        this.patch(dom as HTMLElement, oldChild, newChild);
      }
    }

    newNode.dom = dom;
  }

  private isNodeChanged(a: VNode, b: VNode): boolean {
    return typeof a.type !== typeof b.type || a.type !== b.type || a.props.key !== b.props.key;
  }

  private updateProps(
    target: HTMLElement,
    oldProps: Record<string, unknown>,
    newProps: Record<string, unknown>
  ): void {
    // Remove old properties
    for (const key of Object.keys(oldProps)) {
      if (key === 'children' || key === 'key') continue;
      if (!(key in newProps)) {
        if (key.startsWith('on') && typeof oldProps[key] === 'function') {
          const eventName = key.substring(2).toLowerCase();
          target.removeEventListener(eventName, oldProps[key] as EventListener);
        } else {
          target.removeAttribute(key);
        }
      }
    }

    // Set new properties
    for (const [key, value] of Object.entries(newProps)) {
      if (key === 'children' || key === 'key') continue;

      if (key.startsWith('on') && typeof value === 'function') {
        const eventName = key.substring(2).toLowerCase();
        if (oldProps[key] !== value) {
          if (typeof oldProps[key] === 'function') {
            target.removeEventListener(eventName, oldProps[key] as EventListener);
          }
          target.addEventListener(eventName, value as EventListener);
        }
      } else if (value !== oldProps[key]) {
        target.setAttribute(key, String(value));
      }
    }
  }
}

/**
 * HIGH-THROUGHPUT SYSTEM EXECUTION HARNESS
 */
export class UIOrchestrationRuntime<S, A> {
  private renderer = new DOMRenderer();
  private stateMachine: StateMachine<S, A>;
  private viewFn: (state: S) => VNode;
  private container: HTMLElement;
  private currentVNode?: VNode;
  private animationFrameId: number | null = null;
  private needsRender = false;

  constructor(params: {
    stateMachine: StateMachine<S, A>;
    viewFn: (state: S) => VNode;
    container: HTMLElement;
  }) {
    this.stateMachine = params.stateMachine;
    this.viewFn = params.viewFn;
    this.container = params.container;

    this.stateMachine.subscribe(() => {
      this.scheduleRender();
    });
  }

  public bootstrap(): void {
    this.scheduleRender();
  }

  private scheduleRender(): void {
    if (this.needsRender) return;
    this.needsRender = true;
    this.animationFrameId = requestAnimationFrame(() => this.flush());
  }

  private flush(): void {
    if (!this.needsRender) return;
    const nextState = this.stateMachine.getState();
    const nextVNode = this.viewFn(nextState);

    this.renderer.patch(this.container, this.currentVNode, nextVNode);
    this.currentVNode = nextVNode;
    this.needsRender = false;
  }

  public destroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
