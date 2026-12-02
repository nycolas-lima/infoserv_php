$(document).ready(function () {
    const rotaPessoaJSON = "/pessoas/listar";
    const urlListarPessoas = baseURL + rotaPessoaJSON;

    $.get(urlListarPessoas).done(function(response) {

        const tableHtml = renderizarTabela(response);
        $("#tabelaPessoas").html(tableHtml);

    }).fail(function(error) {
        console.log("Deu erro: " + JSON.stringify(error));
    });

    $(".cadastrarPessoa").on("click", function() {

        $("#tituloModal").text("Cadastrar Pessoa");

    });

    $("#tabelaPessoas").on("click", ".btnEditar", function() {

        const id = $(this).val();

        const pessoaEditarUrl = `/pessoas/${id}/editar`;
        const urleditarPessoa = baseURL + pessoaEditarUrl;

        $("#tituloModal").text("Editar Pessoa");

        $.get(urleditarPessoa).done(function(response) {

            const tableHtml = renderizarTabela(response);
            $("#tabelaPessoas").html(tableHtml);

        }).fail(function(error) {
            console.log("Deu erro: " + JSON.stringify(error));
        });

        $("#modalPessoa").modal("show");

    });

    $("#tabelaPessoas").on("click", ".btnExcluir", function() {

        var id = $(this).val();

        // Remove o HTML da tabela, no caso a linha clicada
        $(this).closest("tr").remove();

    });

    function renderizarTabela(pessoas) {
        const tabelaHead = `
            <thead>
                ${criarCabecalho()}
            </thead>
        `;

        const tabelaBody = `
            <tbody>
                ${criarCorpoTabela(pessoas)}
            </tbody>
        `;

        const tabelaHtml = `
            ${tabelaHead}
            ${tabelaBody}
        `;

        return tabelaHtml;
    }

    function criarCabecalho() {
        const cabecalhoHtml = `
            <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Ações</th>
            </tr>
        ; `

        return cabecalhoHtml;
    }

    function criarCorpoTabela(pessoas){
        let corpoHtml = "";

        for (const pessoa of pessoas) [
            corpoHtml += `
             <tr>
                <td>${pessoa.id}</td>
                <td>${pessoa.nome}</td>
                <td>${pessoa.email}</td>
                <td>${pessoa.telefone}</td>
                <td>
                    <button value="${pessoa.id}" type="button" class="btn btn-warning btnEditar">
                        Editar
                    </button>
                    <button value="${pessoa.id}" type="button" class="btn btn-danger btnExcluir">
                        Excluir
                    </button>
                </td>
            </tr>
            `
        ]

        return corpoHtml;
    }

});