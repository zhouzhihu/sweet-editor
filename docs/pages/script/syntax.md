## 脚本引擎
***

`Sweet-API`脚本默认采用`GraalJSScriptEngine`引擎运行脚本，支持JavaScript的ES6语法。

> 书写脚本时，要求对Java和ES6具有一定的语法了解。

## ES6语法技巧

`ES6`是JavaScript的一种新的版本号6的标准，以下列出了常用的技巧，帮助我们更好的书写脚本。想了解更多请下载[《深入浅出ES6》](https://www.wenjiangs.com/wp-content/uploads/2022/02/ES6-in-depth.zip ':target=_blank')。

* 变量声明

`ES6`为解决`var`声明变量的弊端，提供`let`和`const`：

`let`是一个更完美的`var`，它有着更好的作用域规则；

`const`与`let`声明的变量类似，声明的变量只可以在声明时赋值，不可随意修改，否则会导致SyntaxError；

```js
// 声明变量
let t = "Hello";

// 只在for循环块作用域下有效
for (let i = 0; i < messages.length; i++) {
    ...
}

 // const正确写法
const MAX_CAT_SIZE_KG = 3000;
// 用 const 声明变量后必须要赋值，否则也抛出语法错误
const theFairest;
// 语法错误（SyntaxError）
MAX_CAT_SIZE_KG = 5000;
// 虽然换了一种方式，但仍然会导致语法错误
MAX_CAT_SIZE_KG++;
```

* 模板字符串

`ES6`引入了一种新型的字符串字面量语法，我们称之为`模板字符串`（template strings），使用反撇号字符。为`JavaScript`提供了简单的字符串插值功能。

```js
// 变量插值
let name = "张三";
let msg = "有新消息"；
let content = `${name}您好，您${ms}!`

// 模板字符串中所有的换行、空格、新行、缩进，都会原样输出在生成的字符串中。
let maxPenalty = 5;
let html = `
 <h1>小心！>/h1>
 <p>未经授权打冰球可能受罚
 将近${maxPenalty}分钟。</p>
`;
```

* 解构

解构赋值允许你使用类似数组或对象字面量的语法将数组和对象的属性赋给各种变量。这种赋值语法极度简洁，同时还比传统的属性访问方法更为清晰。

> 数组与迭代器的解构

```js
// 声明 `v1, v2, v3` 的变量，并赋予数组中相应元素项`1,3,4`的值
let [ v1, v2, v3 ] = [1,3,4,5,6,7];

// 跳过被解构数组中的"foo","bar"元素，将"baz"赋值给v3，并声明v3变量
let [,,v3] = ["foo", "bar", "baz"];

// 将被结构数组中元素1赋值给v1变量，后面其它的组成一个新的数组赋值给v2变量；
let [v1, ...v2] = [1, 2, 3, 4];

// 将1赋值给v1，将2赋值给v2，将3赋值给v3
var [v1, [[v2], v3]] = [1, [[2], 3]];

```

> 对象的解构

```js
// 将对象`obj`的`name值`赋值给变量`nameA`,将`age值`赋值给变量`ageA`
let obj = { name: "Bender", age: 12 };
let { name: nameA, age: ageA } = obj;

// 当属性名与变量名一致时，可以通过一种实用的句法简写
// 将对象`obj`的`name值`赋值给变量`name`,将`age值`赋值给变量`age`
let {name, age} = obj;

```

* for-of 循环

> 与 forEach()不同的是，它可以正确响应 break、continue 和 return 语句

```js
// 数组轮询
let a = [1,2,3];
for (let b of a) {
    this.log.info(b + "");
}

// 从数据库中查询数据
let ouinfos = db.camel().table("egd_org_ouinfo").select();
// 轮询结果对象
for (let ouinfo of ouinfos) {
    this.log.info(ouinfo.ouName);
}

```

## Java与脚本交互

> Java对象传递到脚本中，使用方式与在Java中一致

```js
// ouInfoList接收的值是查询出来的List<Map<String, Object>对象
let ouInfoList = db.camel().table("egd_org_ouinfo").select();
// 这样ouInfoList就具有了类型List<Map<String, Object>的所有方法
// 可以调用size()方法获取查询数量
this.log.info(ouInfoList.size() + "");
```

```js
// 引入Java对象
let Collectors = Java.type("java.util.stream.Collectors");
// 调用stream，将id组成List对象
let idList = ouInfoList.stream().map(ouinfo =>{
    return ouinfo.id
}).collect(Collectors.toList());
// for...of 轮询List对象
for (let id of idList) {
    this.log.info(id + "");
}
```