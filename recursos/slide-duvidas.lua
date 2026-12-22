-- Acrescenta o slide final "Dúvidas?" a todos os decks (reveal.js) do site.
-- As páginas comuns não são afetadas. Ligado em `filters`, no _quarto.yml.
function Pandoc(doc)
  if quarto.doc.is_format("revealjs") then
    doc.blocks:insert(pandoc.Header(1, "Dúvidas?", pandoc.Attr("duvidas", { "slide-duvidas" }, { ["background-color"] = "#0a1830" })))
  end
  return doc
end
