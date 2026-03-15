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
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5">
        <h1 class="mb-4">Menu</h1>
        <ul class="list-group">
            <li class="list-group-item"><a href="/">Home</a></li>
            <li class="list-group-item"><a href="/fornecedor">Cadastro de Fornecedor</a></li>
            <li class="list-group-item"><a href="/login">Login</a></li>
            <li class="list-group-item"><a href="/logout">Logout</a></li>
        </ul>
    </div>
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
    if (!fantasia) erros.push("Nome Fantasia não informada");
    if (!endereco) erros.push("Endereço não informado");
    if (!cidade) erros.push("Cidade não informada");
    if (!uf) erros.push("UF não informada");
    if (!cep) erros.push("CEP não informado");
    if (!email) erros.push("Email não informado");
    if (!telefone) erros.push("Telefone não informado");

    res.write(`
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Resultado Cadastro</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5">
    `);

    if (erros.length > 0) {
        res.write(`<div class="alert alert-danger"><h4>Erros encontrados:</h4><ul>`);
        erros.forEach(e => res.write(`<li>${e}</li>`));
        res.write(`</ul></div><a href='/fornecedor' class="btn btn-secondary">Voltar</a>`);
    } else {
        listaFornecedores.push({ cnpj, razao, fantasia, endereco, cidade, uf, cep, email, telefone });
        res.write(`<div class="alert alert-success">Fornecedor cadastrado com sucesso!</div>`);
        res.write("<h2>Lista de fornecedores:</h2><ul class='list-group'>");
        listaFornecedores.forEach(f => {
            res.write(`<li class="list-group-item">${f.razao} - ${f.cnpj}</li>`);
        });
        res.write("</ul><a href='/fornecedor' class='btn btn-primary mt-3'>Cadastrar outro</a>");
    }

    res.write(`
    </div>
</body>
</html>
    `);
    res.end();
});

// Página de login
app.get('/login', (req, res) => {
    res.write(`
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Login</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5">
        <h1 class="mb-4">Login</h1>
        <form method="POST" action="/login" class="card p-4 shadow">
            <div class="mb-3">
                <label class="form-label">Usuário</label>
                <input type="text" name="usuario" class="form-control">
            </div>
            <div class="mb-3">
                <label class="form-label">Senha</label>
                <input type="password" name="senha" class="form-control">
            </div>
            <button type="submit" class="btn btn-primary">Entrar</button>
            <a href="/" class="btn btn-secondary ms-2">Voltar ao Menu</a>
        </form>
    </div>
</body>
</html>
    `);
    res.end();
});

// Processamento do login
app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    res.write(`
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Resultado Login</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5 text-center">
    `);

    if (usuario === "admin" && senha === "1234") {
        res.write(`<div class="alert alert-success">Login realizado com sucesso!</div>`);
        res.write(`<a href='/' class="btn btn-primary">Ir para o Menu</a>`);
    } else {
        res.write(`<div class="alert alert-danger">Usuário ou senha incorretos!</div>`);
        res.write(`<a href='/login' class="btn btn-secondary">Tentar novamente</a>`);
    }

    res.write(`
    </div>
</body>
</html>
    `);
    res.end();
});

// Logout
app.get('/logout', (req, res) => {
    res.write(`
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Logout</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container mt-5 text-center">
        <div class="alert alert-success" role="alert">
            Logout efetuado com sucesso!
        </div>
        <a href="/" class="btn btn-primary">Voltar ao Menu</a>
    </div>
</body>
</html>
    `);
    res.end();
});

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`);
});