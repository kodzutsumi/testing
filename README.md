[![CI](https://github.com/kodzutsumi/testing/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/kodzutsumi/testing/actions/workflows/ci.yml)

This package provides testing utilities.

- [Testing suite](https://jsr.io/@kz/testing/doc/fw/~)
- [Type testing](https://jsr.io/@kz/testing/doc/types/~)

```ts
import {
  Test,
  TestCase,
  TestData,
  TestFixture,
  TestIteration,
  TestNames,
} from '@kz/testing/fw';
import { assertGreater, assertLess } from '@std/assert';

@TestFixture('Comparison')
class _ {
  @TestCase(5)
  @TestCase(4)
  @TestCase(3)
  @Test('greater than 2')
  [TestNames.new]({case}: TestData<number>): void {
    const [value] = case.arguments;

    assertGreater(value, 2);
  }

  @TestIteration(5)
  @Test('less than 5')
  [TestNames.new]({iteration}: TestData): void {
    const { index } = iteration;

    assertLess(index, 5);
  }
}
```

**Testing types**

```ts
import { createInputs, Test, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

const IS_TRUE = true;

type Takes = {
  string: string;
  number: number;
  symbol: symbol;
};

const takes = createInputs<Takes>({
  string: 'string',
  number: 'number',
  symbol: 'symbol',
});

@TestFixture('PropertyKey')
class _ {
  @takes.string.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<PropertyKey, Takes['string']>(IS_TRUE);
  }

  @takes.number.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<PropertyKey, Takes['number']>(IS_TRUE);
  }

  @takes.symbol.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<PropertyKey, Takes['symbol']>(IS_TRUE);
  }
}
```

---

<p align="center">
  <img src="https://docs.i11n.io/assets/img/png/64/banner.png" alt="integereleven" />
</p>

<p align="center">
  &nbsp;
  <a href="https://jsr.io/@kz/testing">
    <img src="https://jsr.io/badges/@kz/testing" alt="JSR version" />
  </a>
  &nbsp;
  <a href="https://jsr.io/@kz/testing">
    <img src="https://jsr.io/badges/@kz/testing/score" alt="JSR Score" />
  </a>
  &nbsp;
  <a href="https://jsr.io/@kz/testing">
    <img src="https://jsr.io/badges/@kz/testing/total-downloads" alt="JSR downloads" />
  </a>
</p>
