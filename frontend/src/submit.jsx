
export const SubmitButton = ({ nodes, edges }) => {

    const handleSubmit = async () => {
        try {
            const response = await fetch('/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            const result = await response.json();
            window.alert(
                `Pipeline summary:\n\nNodes: ${result.num_nodes}\nEdges: ${result.num_edges}\nDirected acyclic graph: ${result.is_dag ? 'Yes' : 'No'}`
            );
        } catch (error) {
            window.alert(`Unable to submit pipeline: ${error.message}`);
        }
    };

    return (
        <div className="submit-shell">
            <button className="submit-button" type="button" onClick={handleSubmit}>Submit pipeline</button>
        </div>
    );
}