class Button
{
    createButton(label, div, process, padding)
    {
        let button = createButton(label).parent(div);
        button.style('background-color', '#FFD700');
        button.style('color', '#000');
        button.style('border', 'none');
        button.style('font-size', '16px');
        button.style('border-radius', '5px');
        button.style('padding', padding);
        button.style('cursor', 'pointer');
        button.style('box-shadow', '0px 4px 6px rgba(0, 0, 0, 0.2)');
        button.style('margin-bottom', '30px');
        
        button.mouseOver(() => {
            button.style('background-color', '#e5c100'); 
        });
        button.mouseOut(() => {
            button.style('background-color', '#FFD700'); 
        });

        if(process)
        {
            button.mousePressed(process);
        }

        return button;
    }
}