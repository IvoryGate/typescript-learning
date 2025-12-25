# Typescript入门

## 初始化

- node
- npm
- pnpm
- "typescript": "5.8.3"

```shell
➜  ~ node -v
v24.11.1
➜  ~ npm -v
11.6.2
➜  ~ pnpm -v
10.22.0
```

npm init -y


### 配置tsconfig.json

tsc --init

## 语言基础与进阶

目的？

为了定义类型，js 是弱类型语言，ts 是强类型语言，用ts进行约束，能够获得更好的编程体验

js 里面常用的数据类型：
- number
- string
- boolean
- null
- undefined
- Date
- Array
- RegExp

ts type 拓展类型 定义新的类型

通过类型和类型的组合生成新的类型

### infterface

面向对象编程中，是一个思想，抽象化思想，class 类是对于事物的描述，进一步抽象是接口