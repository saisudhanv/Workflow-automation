
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-shell">
            <div className="toolbar-shell__header">
                <div>
                    <div className="panel-kicker">Palette</div>
                    <h2 className="panel-title">Node library</h2>
                </div>
                <p className="panel-copy">These draggable tiles use the same shared styling system as the canvas nodes.</p>
            </div>
            <div className="toolbar-grid">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='prompt' label='Prompt' />
                <DraggableNode type='parser' label='Parser' />
                <DraggableNode type='router' label='Router' />
                <DraggableNode type='memory' label='Memory' />
                <DraggableNode type='checklist' label='Checklist' />
            </div>
        </div>
    );
};