#pragma once

#include <CalculatorSpecsJSI.h>

namespace facebook::react {

class NativeCalculatorModule : public NativeCalculatorModuleCxxSpec<NativeCalculatorModule> {
public:
  NativeCalculatorModule(std::shared_ptr<CallInvoker> jsInvoker);

  double add(jsi::Runtime& rt, double a, double b);
  double subtract(jsi::Runtime& rt, double a, double b);
  double multiply(jsi::Runtime& rt, double a, double b);
  double division(jsi::Runtime& rt, double a, double b);
};

} // namespace facebook::react
