
import React from 'react';

// --- Reusable UI Components ---

const Formula = ({ children }: { children: React.ReactNode }) => (
  <code className="bg-green-100 text-green-900 font-mono text-sm rounded px-2 py-1 break-words">{children}</code>
);

// FIX: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const Section = ({ title, icon, children }: { title: string, icon: React.ReactElement, children: React.ReactNode }) => (
    <section className="bg-white p-6 sm:p-8 rounded-xl shadow-lg mb-8 transition-shadow duration-300 hover:shadow-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center border-b pb-3 border-gray-200">
            {icon}
            <span className="ml-3">{title}</span>
        </h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
            {children}
        </div>
    </section>
);

const SubSectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-xl font-semibold text-gray-700 mt-6 mb-3">{children}</h3>
);

interface TableRow {
    formula: string;
    func: string;
    example: string;
}

const FormulaTable = ({ headers, data }: { headers: string[], data: TableRow[] }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
                <tr>
                    {headers.map((header, index) => (
                        <th key={index} className="text-left font-semibold text-gray-600 px-4 py-3 text-sm tracking-wider">{header}</th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
                {data.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-4 py-3 align-top"><Formula>{row.formula}</Formula></td>
                        <td className="px-4 py-3 text-gray-600 align-top text-sm">{row.func}</td>
                        <td className="px-4 py-3 text-gray-600 align-top text-sm">{row.example}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

// --- SVG Icons ---

const BookOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);

const CalculatorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const LightBulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const ClipboardListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);

const LinkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
);

const AcademicCapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v-5.5a2 2 0 012-2h.5a2 2 0 012 2v5.5" />
    </svg>
);

// --- Main App Component ---

export default function App() {
    const tableHeaders = ["Fórmula", "Função", "Exemplo Profissional"];

    const arithmeticData: TableRow[] = [
        { formula: "=SOMA(A1:A10)", func: "Soma os valores do intervalo", example: "Total de vendas no mês" },
        { formula: "=MÉDIA(B2:B20)", func: "Calcula a média dos valores", example: "Média de desempenho de equipes" },
        { formula: "=MÍNIMO(C1:C10)", func: "Retorna o menor valor", example: "Menor custo entre fornecedores" },
        { formula: "=MÁXIMO(D1:D10)", func: "Retorna o maior valor", example: "Maior faturamento por produto" },
    ];

    const logicalData: TableRow[] = [
        { formula: '=SE(A1>100;"Acima";"Abaixo")', func: "Retorna um valor condicional", example: "Classificação de metas" },
        { formula: "=E(A1>0;B1<100)", func: "Retorna VERDADEIRO se todas as condições forem verdadeiras", example: "Validação de critérios simultâneos" },
        { formula: '=OU(A1="Sim";B1="Sim")', func: "Retorna VERDADEIRO se pelo menos uma for verdadeira", example: "Análise de decisões binárias" },
    ];

    const lookupData: TableRow[] = [
        { formula: '=PROCV("Produto";A2:C100;2;FALSO)', func: "Procura verticalmente um valor e retorna associado", example: "Consulta de preço unitário por produto" },
        { formula: '=ÍNDICE(B2:B10;CORRESP("Carlos";A2:A10;0))', func: "Retorna valor cruzado com base em duas listas", example: "Busca de salário de colaborador" },
    ];
    
    const textDateData: TableRow[] = [
        { formula: '=CONCATENAR(A1;" ";B1)', func: "Une textos", example: "Montagem de nomes completos" },
        { formula: "=ESQUERDA(A1;5)", func: "Retorna os primeiros caracteres", example: "Extração de códigos de produto" },
        { formula: "=HOJE()", func: "Retorna a data atual", example: "Registro automático de data" },
        { formula: "=DIAS(D1;C1)", func: "Calcula diferença entre datas", example: "Controle de prazos de entrega" },
    ];

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
            <header className="bg-white shadow-md">
                <div className="container mx-auto px-6 py-4">
                    <h1 className="text-3xl font-bold text-gray-800">Principais Fórmulas do Excel com Aplicações Profissionais</h1>
                </div>
            </header>

            <main className="container mx-auto p-4 sm:p-6 md:p-8">
                <Section title="1. Introdução Conceitual" icon={<BookOpenIcon />}>
                    <p>O Microsoft Excel é uma ferramenta essencial na prática profissional para análise de dados, controle financeiro, modelagem de cenários e automação de cálculos. Dominar as fórmulas mais utilizadas permite maior produtividade, precisão e autonomia na manipulação de planilhas.</p>
                    <p>Nesta aula, serão abordadas as principais fórmulas do Excel, com foco na aplicação em contextos profissionais como finanças, gestão de projetos, controle de estoque e análise de desempenho.</p>
                </Section>

                <Section title="2. Desenvolvimento com Aplicação Prática" icon={<CalculatorIcon />}>
                    <SubSectionTitle>2.1 Fórmulas Aritméticas e Estatísticas</SubSectionTitle>
                    <FormulaTable headers={tableHeaders} data={arithmeticData} />

                    <SubSectionTitle>2.2 Fórmulas Lógicas e Condicionais</SubSectionTitle>
                    <FormulaTable headers={tableHeaders} data={logicalData} />

                    <SubSectionTitle>2.3 Fórmulas de Procura e Referência</SubSectionTitle>
                    <FormulaTable headers={tableHeaders} data={lookupData} />
                    
                    <SubSectionTitle>2.4 Fórmulas de Texto e Data</SubSectionTitle>
                    <FormulaTable headers={tableHeaders} data={textDateData} />
                </Section>

                <Section title="3. Exemplos de Aplicação Profissional" icon={<LightBulbIcon />}>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-gray-800">Exemplo 1: Controle de Estoque</h4>
                            <p>Utilizar <Formula>=SE(Quantidade&lt;Reposição;"Repor";"OK")</Formula> para indicar necessidade de reposição automática.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800">Exemplo 2: Indicadores de Desempenho</h4>
                            <p>Usar <Formula>=MÉDIASE(F2:F100;G2:G100;"Financeiro")</Formula> para calcular média de desempenho de um departamento específico.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800">Exemplo 3: Relatório de Vendas</h4>
                            <p>Aplicar <Formula>=SOMASE(A2:A100;"ProdutoX";B2:B100)</Formula> para totalizar as vendas de um produto específico.</p>
                        </div>
                    </div>
                </Section>
                
                <Section title="4. Atividade Orientada" icon={<ClipboardListIcon />}>
                    <div className="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-r-lg">
                        <h4 className="font-bold text-purple-800">Situação-problema:</h4>
                        <p className="text-purple-700">Você é responsável pelo controle de despesas de um projeto. A planilha contém os seguintes dados: categorias de despesa, valor planejado, valor realizado e datas.</p>
                    </div>
                    <h4 className="text-lg font-semibold mt-6 mb-2">Tarefa:</h4>
                    <ul className="list-disc list-inside space-y-3">
                        <li>Crie uma coluna com a diferença entre o planejado e o realizado usando <Formula>=C2-B2</Formula>.</li>
                        <li>Insira uma fórmula condicional que destaque despesas acima do planejado com <Formula>=SE(D2&gt;0;"Excedente";"Dentro do Orçamento")</Formula>.</li>
                        <li>Calcule o total e a média de gastos com <Formula>=SOMA</Formula> e <Formula>=MÉDIA</Formula>.</li>
                        <li>Gere um alerta automático para valores realizados acima de R$10.000 usando <Formula>=SE(C2&gt;10000;"Revisar";"OK")</Formula>.</li>
                    </ul>
                </Section>

                <Section title="5. Indicação de Fontes" icon={<LinkIcon />}>
                    <ul className="space-y-3">
                        <li><a href="https://learn.microsoft.com/pt-br/training/excel/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline hover:text-blue-800 transition-colors">Microsoft Learn – Excel</a></li>
                        <li><a href="https://exceljet.net/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline hover:text-blue-800 transition-colors">ExcelJet</a></li>
                        <li><a href="https://support.microsoft.com/pt-br/excel" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline hover:text-blue-800 transition-colors">Guia Oficial do Excel (Microsoft 365)</a></li>
                        <li>Curso gratuito da FGV: "Excel Básico para o Mercado de Trabalho"</li>
                    </ul>
                </Section>

                <Section title="Sugestão para EAD" icon={<AcademicCapIcon />}>
                    <ul className="list-disc list-inside space-y-2">
                        <li><strong>Roteiro de vídeo:</strong> Introdução conceitual + demonstração prática no Excel (com tela compartilhada).</li>
                        <li><strong>Guia de leitura:</strong> Versão em PDF com fórmulas, exemplos e links clicáveis.</li>
                        <li><strong>Exercícios digitais:</strong> Planilha modelo com células a preencher e autoavaliação.</li>
                        <li><strong>Plataforma:</strong> Moodle ou Google Sala de Aula, com envio de exercício final e fórum de dúvidas.</li>
                    </ul>
                </Section>

            </main>

            <footer className="text-center py-6 mt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Material de Aula. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
}