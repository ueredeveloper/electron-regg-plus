/**
 * @nome Finalidade
 * @diretorio models
 * @descricao Modelos de Tabelas
 * @arquivo finalidade-model.js
 * @id 
 *
 *
 */

class FinalidadeModel {

	constructor() { }

	getSample() { return [] }

	/**
	 * Posição da finalidade na ordem padrão:
	 * 0 abastecimento, 1 criação/dessedentação de animais, 2 irrigação, 3 outras.
	 * @param {string} finalidade
	 * @returns {number}
	 */
	getOrder(finalidade) {
		const nome = (finalidade ?? "").toLowerCase();
		// "abs" e "irr" cobrem erros de digitação, como "abstecimento" e "irrgigação"
		if (nome.includes("aba") || nome.includes("abs")) return 0;
		if (nome.includes("cri") || nome.includes("des")) return 1;
		if (nome.includes("irr")) return 2;
		return 3;
	}

	/**
	 * Converte uma array de finalidades em um string
	 * Tag anterior: <finalidades_tag></finalidades_tag>
	 * @param {*} finalidades 
	 * @returns 
	 */
	getPurpouseString(finalidades) {
		// Filtra as finalidades autorizadas e converte os nomes em minúsculo, sem espaços sobrando
		const nomes = this.sortPurposes(finalidades)
			.filter((f) => f.tipoFinalidade.id === 2)
			.map((f) => f.finalidade)
			.toString()
			.toLowerCase()
			.split(",")
			.map((nome) => nome.trim())
			.filter(Boolean);

		// Remove os repetidos e organiza na ordem padrão
		const ordenados = [...new Set(nomes)].sort((a, b) => this.getOrder(a) - this.getOrder(b));

		// Separa por vírgula, com 'e' antes do último
		const ultimo = ordenados.pop() ?? "";
		return ordenados.length ? `${ordenados.join(", ")} e ${ultimo}` : ultimo;
	}

	// Organiza na ordem padrão (ver getOrder) e, dentro de cada grupo, pela ordem de cadastro
	sortPurposes(purposes) {
		return [...purposes].sort((a, b) =>
			this.getOrder(a.finalidade) - this.getOrder(b.finalidade) || (a.id ?? 0) - (b.id ?? 0)
		);
	}

}
