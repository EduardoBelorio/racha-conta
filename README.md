# 💸 Racha de Conta

> App mobile para dividir contas entre amigos com cálculo de gorjeta, avatares automáticos e detalhamento individual — desenvolvido em **React Native + Expo**

---

## 📌 Sobre o Projeto

Aplicativo mobile desenvolvido como atividade prática da disciplina de **Programação Móvel**. Permite dividir o valor de uma conta entre qualquer número de pessoas, com suporte a gorjeta e exibição do valor exato que cada um deve pagar.

Desenvolvido com **React Native + Expo**, demonstrando entrada de dados com máscara, animações em componentes, gerenciamento de estado complexo e layout responsivo com teclado.

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Versão | Função |
|---|---|---|
| React Native | 0.76+ | Framework mobile |
| Expo | ~52.0.0 | Plataforma de desenvolvimento |
| JavaScript | ES2022+ | Linguagem principal |
| Animated API | — | Animações nativas |
| React Hooks | — | Gerenciamento de estado |

---

## 📁 Estrutura do Projeto

```
racha-conta/
│
├── App.js              # Código principal do app
├── package.json        # Dependências do projeto
├── app.json            # Configurações do Expo
└── assets/             # Ícones e splash screen
```

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- [Node.js 20+](https://nodejs.org/)
- [Expo Go](https://expo.dev/go) instalado no celular

---

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/racha-conta.git
cd racha-conta
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o servidor

```bash
npx expo start --tunnel
```

### 4. Abra no celular

Escaneie o QR Code exibido no terminal com o app **Expo Go** (Android) ou pela câmera (iOS).

---

## 🎯 Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 💳 Valor da conta | Entrada com máscara automática em R$ |
| 🙏 Gorjeta | Seletor rápido: 0%, 5%, 10%, 15%, 20% |
| 👥 Pessoas | Adicionar, remover e renomear participantes |
| 🎨 Avatar | Gerado automaticamente com iniciais e cor única |
| 📊 Resultado | Subtotal, gorjeta, total e valor por pessoa |
| 🔢 Detalhamento | Lista individual de quanto cada um deve |

---

## 📖 Componentes do App

| Componente | Descrição |
|---|---|
| `BillSection` | Input de valor com máscara monetária |
| `TipSection` | Seletor visual de gorjeta |
| `PeopleSection` | Lista de participantes com add/remove |
| `PersonRow` | Card de pessoa com avatar e edição inline |
| `ResultPanel` | Painel animado com resultado completo |
| `Avatar` | Avatar com iniciais e cor gerada por nome |
| `AnimatedNumber` | Número com animação de bounce ao mudar |

---

## 🧠 Conceitos React Native Utilizados

- `useState`, `useRef`, `useCallback`
- `KeyboardAvoidingView` para não cobrir inputs com teclado
- `ScrollView` com `keyboardShouldPersistTaps`
- `TextInput` com máscara numérica customizada
- `Alert` nativo do dispositivo
- `Animated.spring` em múltiplos componentes
- Componentização avançada com props e callbacks

---

## 📋 Exemplo de Uso

```
1. Digite o valor da conta → R$ 150,00
2. Selecione a gorjeta → 10%
3. Adicione as pessoas → João, Maria, Pedro
4. Resultado automático:
   - Total com gorjeta: R$ 165,00
   - Por pessoa: R$ 55,00
```

---

## 🗄️ Estrutura de Dados

### Pessoa
| Campo | Tipo | Descrição |
|---|---|---|
| `id` | Number | Identificador único gerado localmente |
| `name` | String | Nome da pessoa |

### Cálculo
| Campo | Descrição |
|---|---|
| `subtotal` | Valor digitado |
| `gorjeta` | subtotal × (tip / 100) |
| `total` | subtotal + gorjeta |
| `porPessoa` | total / quantidade de pessoas |

---

## 📚 Referências

- [Documentação oficial React Native](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [React Native TextInput](https://reactnative.dev/docs/textinput)
- [React Native Animated](https://reactnative.dev/docs/animated)
- [Expo Go](https://expo.dev/go)
