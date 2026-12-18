# Limite de uso

Mod do Claude Code, por Rodrigo Talman, que mostra quanto ainda resta do seu limite de uso da assinatura, como a bateria de um celular.

## O que ele faz

Acima do campo de mensagem aparecem duas barras:

- **Diário (5h):** a janela de uso de 5 horas.
- **Semanal:** a janela de uso de 7 dias.

Cada barra começa cheia e vai esvaziando conforme você usa. Ao lado dela aparece a porcentagem que resta, por exemplo `62%`. A cor muda com o que sobra:

- verde, com mais de 50% restante;
- amarelo, de 20% a 50%;
- vermelho, com menos de 20%.

As barras se atualizam sozinhas a cada resposta do Claude e funcionam no terminal, no app desktop e no VS Code.

## Como usar

No Claude Code, rode:

```
/plugin install limite-de-uso --marketplace RodrigoTalman/limite-de-uso
```

Depois comece uma conversa. Não há nada para configurar. As barras aparecem depois da primeira resposta do Claude, que é quando o uso é medido.

## Requisitos e limites

- Precisa de uma conta de assinatura (Pro ou Max). Em conta sem assinatura, ou antes da primeira medição, nada é mostrado.
- O mod só lê o uso informado pelo próprio Claude Code. Não envia dados para fora do seu computador e não grava nada em disco.

## Licença

MIT. Veja o arquivo `LICENSE`.
