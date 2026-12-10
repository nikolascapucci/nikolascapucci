"use strict";

const cases = [
  {
    evidence: "Automatizei o login com Cypress.",
    answer: "A pessoa automatizou o login com Playwright.",
    decision: "review",
    reason: "A evidência cita Cypress. Trocar a ferramenta por Playwright introduz uma informação sem apoio no relato."
  },
  {
    evidence: "Escrevi cenários em Gherkin para o fluxo de pagamento.",
    answer: "A pessoa descreveu cenários de pagamento em Gherkin.",
    decision: "approve",
    reason: "A resposta preserva a ferramenta, a atividade e o fluxo. Os três elementos podem ser conferidos no relato."
  },
  {
    evidence: "Durante meu estágio, executei testes de API.",
    answer: "A pessoa tem dois anos de experiência em testes de API.",
    decision: "review",
    reason: "O relato confirma a atividade, mas omite a duração do estágio. Afirmar dois anos exigiria outra evidência."
  }
];

const selector = document.querySelector("#case");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const buttons = choices.querySelectorAll("button");

function showCase() {
  const scenario = cases[selector.selectedIndex];
  document.querySelector("#evidence").textContent = "“" + scenario.evidence + "”";
  document.querySelector("#answer").textContent = "“" + scenario.answer + "”";
  feedback.textContent = "";
  for (const button of buttons) button.setAttribute("aria-pressed", "false");
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const scenario = cases[selector.selectedIndex];
    const matches = button.dataset.choice === scenario.decision;
    for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
    const expected = scenario.decision === "approve" ? "Aprovar." : "Pedir revisão.";
    feedback.textContent = (matches ? "Concorda com o critério de QA. " : "Decisão esperada: " + expected + " ") + scenario.reason;
  });
}
selector.addEventListener("change", showCase);
selector.parentElement.hidden = false;
choices.hidden = false;
showCase();
