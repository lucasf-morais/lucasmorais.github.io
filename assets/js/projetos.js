/* =====================================================================
   Projetos — cadastro único
   ---------------------------------------------------------------------
   A galeria (projetos/index.html) e a página de cada projeto
   (projetos/projeto.html?p=01) são montadas a partir desta lista.
   Adicionar: copie um bloco { ... } da lista, troque os dados e coloque
              as fotos em projetos/fotos/<id>/ (ex.: projetos/fotos/03/).
   Editar:    altere os campos do bloco; a galeria e a página acompanham.
   Remover:   apague o bloco (e a pasta de fotos dele, se houver).
   A ordem dos blocos é a ordem da galeria.

   Campos
     id         "03"                       número com dois dígitos
     nome       "Nome curto"               aparece como PROJETO 03 // NOME CURTO
     titulo     título do projeto
     categoria  texto curto, opcional
     descricao  uma ou duas frases
     situacao   opcional: "concluído" ou "em andamento"
     linkedin   opcional: link da publicação relacionada no LinkedIn
     provisorio true enquanto o projeto não for real/confirmado:
                mostra [ provisório ] na plaqueta. Apague a linha ao publicar.
     fotos      lista; cada foto é um destes formatos:
                  { arquivo: "01.jpg", legenda: "Legenda curta da foto" }
                  { antes: "02.jpg", depois: "03.jpg", legenda: "Legenda curta do par" }
                A primeira foto vira a capa na galeria.
     downloads  opcional; cada material:
                  { nome: "Nome do material", descricao: "Descrição curta", formato: "PDF", versao: "1.0",
                    data: "aaaa-mm", arquivo: "arquivos/03/arquivo.pdf",
                    github: "https://github.com/lucasf-morais/..." }
                O caminho do arquivo é relativo à pasta projetos/.

   Use apenas conteúdo real. Projetos sem fotos aparecem como
   "imagens em preparação". Os blocos abaixo são provisórios: não
   representam projetos confirmados.
   ===================================================================== */
window.PROJETOS = [
  {
    id: "01",
    nome: "Em definição",
    titulo: "Título do projeto",
    categoria: "",
    descricao: "Descrição do projeto. Detalhes em breve.",
    situacao: "",
    linkedin: "",
    provisorio: true,
    fotos: [],
    downloads: []
  },
  {
    id: "02",
    nome: "Em definição",
    titulo: "Título do projeto",
    categoria: "",
    descricao: "Descrição do projeto. Detalhes em breve.",
    situacao: "",
    linkedin: "",
    provisorio: true,
    fotos: [],
    downloads: []
  }
];
