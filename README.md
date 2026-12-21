# Contrato automático do Programa de Idiomas

Ao pedir a bolsa de idioma, o termo de desconto é gerado sozinho, assinado no portal e anexado em PDF ao chamado.

**Situação:** Em produção · **Área:** Automação de processos

![Protótipo](tela.png)

## Problema
A autorização de desconto em folha seguia um modelo de documento preenchido à parte.

## Solução
- Seletor visual de modalidade com cálculo do subsídio
- Pré-visualização do termo no layout do documento oficial
- Aceite somente pelo próprio colaborador, com data, hora, fuso e IP do servidor
- PDF gerado e anexado automaticamente à requisição

## Como funciona
```mermaid
flowchart LR
  M[Modalidade] --> S[onSubmit] --> P[Prévia do termo] --> A[De acordo] --> B[Business Rule] --> D[PDF na requisição]
```

## Tecnologias
Widgets + spModal · GlideAjax · Business Rule async · PDFGenerationAPI

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `gerar-pdf.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
