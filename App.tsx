import React, { useState } from 'react';

const LovableToolsManager = () => {
    const [tools, setTools] = useState([]);
    const [filter, setFilter] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');

    // Function to filter tools by tags
    const filteredTools = tools.filter(tool => tool.tags.includes(filter));

    // Function to sort tools
    const sortedTools = [...filteredTools].sort((a, b) => {
        return sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    });

    const handleClipboardCopy = (toolName) => {
        navigator.clipboard.writeText(toolName).then(() => {
            alert(`${toolName} copied to clipboard!`);
        }).catch(err => {
            console.error('Could not copy text: ', err);
        });
    };

    return (
        <div role="application">
            <h1>Lovable Tools Manager</h1>
            <input 
                type="text" 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)} 
                placeholder="Filter by tag" 
                aria-label="Filter tools by tag"
        />
            <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>Sort</button>
            <ul>
                {sortedTools.map(tool => (
                    <li key={tool.id}>
                        <span>{tool.name}</span>
                        <button onClick={() => handleClipboardCopy(tool.name)} aria-label={`Copy ${tool.name} to clipboard`}>Copy</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LovableToolsManager;