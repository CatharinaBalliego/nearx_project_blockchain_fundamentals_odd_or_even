import { network } from "hardhat";

//   npx hardhat run scripts/deploy.ts --network bsctest

const { ethers } = await network.create({
  network: "bsctest",
  chainType: "l1",
});

const [deployer] = await ethers.getSigners();

const net = await ethers.provider.getNetwork();
const balance = await ethers.provider.getBalance(deployer.address);

console.log("Rede:        ", net.name, "(chainId", net.chainId + ")");
console.log("Deployer:    ", deployer.address);
console.log("Saldo:       ", ethers.formatEther(balance), "tBNB");

if (balance === 0n) {
  throw new Error(
    "Saldo zerado. Pegue tBNB no faucet: https://www.bnbchain.org/en/testnet-faucet"
  );
}

console.log("\nFazendo deploy de OddOrEven...");

const oddOrEven = await ethers.deployContract("OddOrEven");
await oddOrEven.waitForDeployment();

const address = await oddOrEven.getAddress();
const deployTx = oddOrEven.deploymentTransaction();

console.log("\n✅ OddOrEven implantado!");
console.log("Endereço:    ", address);
console.log("Tx hash:     ", deployTx?.hash);
console.log("Explorer:    ", `https://testnet.bscscan.com/address/${address}`);

console.log(
  "\nPara verificar o código-fonte na BscScan rode:\n" +
    `  npx hardhat verify --network bsctest ${address}`
);
