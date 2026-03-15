import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

var listaFornecedores = [];

// Página inicial (menu)
app.get('/', (req, res) => {
    res.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Menu Principal</title>
            </head>
            <body>
                <h1>Menu</h1>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/fornecedor">Cadastro de Fornecedor</a></li>
                    <li><a href="/login">Login</a></li>
                    <li><a href="/logout">Logout</a></li>
                </ul>
            </body>
        </html>
    `);
    res.end();
});

// Página de cadastro de fornecedor
app.get('/fornecedor', (req, res) => {
    res.write(`
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Cadastro de Fornecedor</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5">
        <h1 class="mb-4">Cadastro de Fornecedor</h1>
        <form method="POST" action="/fornecedor" class="card p-4 shadow">
            <div class="mb-3">
                <label class="form-label">CNPJ</label>
                <input type="text" name="cnpj" class="form-control">
            </div>
            <div class="mb-3">
                <label class="form-label">Razão Social</label>
                <input type="text" name="razao" class="form-control">
            </div>
            <div class="mb-3">
                <label class="form-label">Nome Fantasia</label>
                <input type="text" name="fantasia" class="form-control">
            </div>
            <div class="mb-3">
                <label class="form-label">Endereço</label>
                <input type="text" name="endereco" class="form-control">
            </div>
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Cidade</label>
                    <input type="text" name="cidade" class="form-control">
                </div>
                <div class="col-md-2 mb-3">
                    <label class="form-label">UF</label>
                    <input type="text" name="uf" class="form-control">
                </div>
                <div class="col-md-4 mb-3">
                    <label class="form-label">CEP</label>
                    <input type="text" name="cep" class="form-control">
                </div>
            </div>
            <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" name="email" class="form-control">
            </div>
            <div class="mb-3">
                <label class="form-label">Telefone</label>
                <input type="text" name="telefone" class="form-control">
            </div>
            <button type="submit" class="btn btn-primary">Cadastrar</button>
            <a href="/" class="btn btn-secondary ms-2">Voltar ao Menu</a>
        </form>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
    `);
    res.end();
});

// Processamento do cadastro
app.post('/fornecedor', (req, res) => {
    const { cnpj, razao, fantasia, endereco, cidade, uf, cep, email, telefone } = req.body;

    let erros = [];
    if (!cnpj) erros.push("CNPJ não informado");
    if (!razao) erros.push("Razão Social não informada");
    if (!fantasia) erros.push("Nome Fantasia não informado");
    if (!endereco) erros.push("Endereço não informado");
    if (!cidade) erros.push("Cidade não informada");
    if (!uf) erros.push("UF não informada");
    if (!cep) erros.push("CEP não informado");
    if (!email) erros.push("Email não informado");
    if (!telefone) erros.push("Telefone não informado");

    if (erros.length > 0) {
        res.write("<h1>Erros encontrados:</h1><ul>");
        erros.forEach(e => res.write(`<li>${e}</li>`));
        res.write("</ul><a href='/fornecedor'>Voltar</a>");
    } else {
        listaFornecedores.push({ cnpj, razao, fantasia, endereco, cidade, uf, cep, email, telefone });
        res.write("<h1>Fornecedor cadastrado com sucesso!</h1>");
        res.write("<h2>Lista de fornecedores:</h2><ul>");
        listaFornecedores.forEach(f => {
            res.write(`<li>${f.razao} - ${f.cnpj}</li>`);
        });
        res.write("</ul><a href='/fornecedor'>Cadastrar outro</a>");
    }
    res.end();
});

// Página de login
app.get('/login', (req, res) => {
    res.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Login</title>
            </head>
            <body>
                <h1>Login</h1>
                <form method="POST" action="/login">
                    <label>Usuário: <input type="text" name="usuario"></label><br>
                    <label>Senha: <input type="password" name="senha"></label><br>
                    <button type="submit">Entrar</button>
                </form>
                <a href="/">Voltar ao Menu</a>
            </body>
        </html>
    `);
    res.end();
});

// Processamento do login
app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    if (usuario === "admin" && senha === "1234") {
        res.write("<h1>Login realizado com sucesso!</h1>");
        res.write("<a href='/'>Ir para o Menu</a>");
    } else {
        res.write("<h1>Usuário ou senha incorretos!</h1>");
        res.write("<a href='/login'>Tentar novamente</a>");
    }
    res.end();
});

// Logout
app.get('/logout', (req, res) => {
    res.write("<h1>Logout efetuado com sucesso!</h1>");
    res.write("<a href='/'>Voltar ao Menu</a>");
    res.end();
});

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`);
});
