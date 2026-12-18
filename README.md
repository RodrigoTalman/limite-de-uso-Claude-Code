# Limite de uso

Mod do Claude Code, por Rodrigo Talman, que mostra quanto ainda resta do seu limite de uso da assinatura, como a bateria de um celular.

## O que ele faz

Acima do campo de mensagem aparecem, lado a lado:

- **5 horas:** a janela de uso de 5 horas.
- **Semana:** a janela de uso de 7 dias.

Cada uma mostra a porcentagem que resta, em destaque, e uma barra de 10 gomos que se apagam conforme você usa (cada gomo vale 10%). A cor muda com o que sobra:

- verde, com mais de 50% restante;
- âmbar, de 21% a 50%;
- laranja, de 11% a 20%;
- vermelho, com 10% ou menos.

As barras se atualizam sozinhas a cada resposta do Claude e funcionam no terminal, no app desktop e no VS Code.

## Como instalar

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install limite-de-uso --marketplace RodrigoTalman/limite-de-uso-Claude-Code
```

Responda `y` para adicionar o marketplace e escolha o escopo de usuário.

Pelo shell:

```bash
claude plugin install limite-de-uso --marketplace RodrigoTalman/limite-de-uso-Claude-Code
```

No app desktop, onde `/plugin` não roda: clique no + ao lado do campo de mensagem, depois Plugins, Add marketplace com `RodrigoTalman/limite-de-uso-Claude-Code`, depois Add plugin.

Não há nada para configurar. As barras aparecem depois da primeira resposta do Claude, que é quando o uso é medido.

Se o repositório for privado, só instala para quem pode lê-lo no GitHub e já tem uma credencial git para github.com no computador (chave SSH, ou `gh auth login` e depois `gh auth setup-git`).

## Requisitos e limites

- Precisa de uma conta de assinatura (Pro ou Max). Em conta sem assinatura, ou antes da primeira medição, nada é mostrado.
- O mod só lê o uso informado pelo próprio Claude Code. Não envia dados para fora do seu computador e não grava nada em disco.

## Licença

MIT. Veja o arquivo `LICENSE`.
