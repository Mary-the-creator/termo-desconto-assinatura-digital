(function executeRule(current) {
  var v = current.variables;
  if (!(v.aceite_data_hora + '')) return;
  var dados = TermoAjax.montarDados(v.colaborador + '', v.filial + '', v.modalidade + '');
  var html = TermoAjax.montarDocumentoPdf(dados, lerAceite(v));
  var res = new sn_pdfgeneratorutils.PDFGenerationAPI()
    .convertToPDF(html, 'sc_req_item', current.sys_id + '', 'Termo_' + current.number);
  if (res.status !== 'success') gs.error('Falha no termo de ' + current.number);
})(current);
