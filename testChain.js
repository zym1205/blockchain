const Block = require("./Block.js");
const Blockchain = require("./Blockchain.js");

console.log('=====区块链测试开始=====');

try {
    //1.测试创世区块
    console.log("1.测试创世纪区块:")

    const genesis = Block.genesis;

    console.log("---索引: ", genesis.index);
    console.log("---数据: ", genesis.data);
    console.log("---哈希: ", genesis.hash);
    console.log("---前一区块哈希: ", genesis.previousHash);
    console.log("---nonce: ", genesis.nonce);
    console.log("测试创世纪区块创建成功, +++++++++++++++++++++++++")
    //2.测试初始化区块链
    console.log("2.测试初始化区块链: ");
    const blockchain = new Blockchain();

    console.log("-----区块链长度: ", blockchain.get().length);
    console.log("-----最新的区块索引：", blockchain.latestBlock.index);
    console.log("-----挖矿难度: ", blockchain.difficulty);
    console.log("测试初始化区块链成功， +++++++++++++++++++++++");

    //3.测试哈希难度验证函数
    console.log("3. 测试哈希难度验证函数: ");
    console.log("---当前难度要求: ", blockchain.difficulty, "个前导0");
    const validHash = "000abc123def";
    const InvalidHash = "00abc123def";
    // hash值前面的0，大于等于3的时候，会返回true，小于3的时候，会返回false
    console.log("---" + validHash + "是否有效: ", blockchain.isValidHashDifficulty(validHash));
    console.log("---" + InvalidHash + "是否有效: ",blockchain.isValidHashDifficulty(InvalidHash));
    console.log("测试哈希难度验证函数成功，+++++++++++++++++++++++");
    //4.测试哈希计算函数
    console.log("4.测试哈希计算函数: ");
    const testHash = blockchain.calculateHash(0,'0', 1234567890, "测试数据", 0);
    console.log("---计算出的哈希值: ", testHash);
    console.log("---哈希长度: ", testHash.length, "字符");
    console.log("测试哈希计算函数成功，+++++++++++++++++")；
    //5.测试挖第一个区块
    console.log("5.测试挖第一个区块: ");
    

} catch (error) {
    console.log(error);
}