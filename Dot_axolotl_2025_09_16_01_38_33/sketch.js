let saldo = 1000;
let opcao;
let contSaques = 0;
let contDepositos = 0;
const saldoMaximo = 5000;

do {
  opcao = prompt(
    "=== Caixa Eletrônico ===\n" +
    "1 - Ver saldo\n" +
    "2 - Depositar\n" +
    "3 - Sacar\n" +
    "4 - Sair\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
    case "1":
      alert("Seu saldo atual é: R$" + saldo.toFixed(2));
      break;

    case "2":
      let deposito = parseFloat(prompt("Digite o valor para depositar:"));
      if (!isNaN(deposito) && deposito > 0) {
        if (saldo + deposito > saldoMaximo) {
          alert("Depósito recusado! O saldo máximo permitido é de R$5000. Seu saldo atual é R$" + saldo.toFixed(2));
        } else {
          contDepositos++;
          let taxa = 0;

          if (contDepositos > 1) {
            taxa = deposito * 0.01;
            saldo += (deposito - taxa);
            alert("Foi cobrada uma taxa de 1%: R$" + taxa.toFixed(2));
          } else {
            saldo += deposito;
            alert("Primeiro depósito gratuito!");
          }

          alert("Depósito realizado com sucesso!\nNovo saldo: R$" + saldo.toFixed(2));
        }
      } else {
        alert("Valor inválido para depósito.");
      }
      break;

    case "3":
      let saque = parseFloat(prompt("Digite o valor para sacar:"));
      if (isNaN(saque) || saque <= 0) {
        alert("Valor inválido para saque.");
      } else if (saque < 10) {
        alert("O valor mínimo para saque é R$10.00.");
      } else {
        let taxaSaque = 0;
        contSaques++;

        if (contSaques > 3) {
          taxaSaque = 2;
        }

        let valorTotal = saque + taxaSaque;

        if (valorTotal > saldo) {
          alert("Saldo insuficiente para saque com taxa.");
          contSaques--; // desfaz a contagem se saque não for realizado
        } else {
          saldo -= valorTotal;
          if (taxaSaque > 0) {
            alert("Taxa de R$2,00 aplicada após 3 saques gratuitos.");
          }
          alert("Saque de R$" + saque.toFixed(2) + " realizado com sucesso!\nNovo saldo: R$" + saldo.toFixed(2));
        }
      }
      break;

    case "4":
      alert("Obrigado por usar nosso caixa eletrônico!");
      break;

    default:
      alert("Opção inválida. Tente novamente.");
  }
} while (opcao !== "4");