/**
* @nome Parecer de Registro de Uso
* @descricao Conclusão do parecer
* @diretorio 12
* @arquivo conclusion-view.js
* @id 
*
*
*/

class ConclusionView {
    constructor() {
        this.div = document.getElementById('conclusion-view');
        this.render();
    }

    render() {

        let innerHTML = `
			<p><strong>IV. DA CONCLUSÃO </strong></p>
			<p>
			16. Com base nas informações deste processo e análise do mesmo, recomendo o DEFERIMENTO do pedido e a emissão do ato de registro de uso, 
            por meio de 01 (um) poço <span class="inter-tipo-poco"></span> para fins de <span class="inter-finalidades"></span>, conforme as especificações 
            descritas neste Parecer.
			</p>

		`;
        if (this.div !== null) this.div.innerHTML = innerHTML;

    }
    
}