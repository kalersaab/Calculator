#include "NativeCalculatorModule.h"
#include <stdexcept>

namespace facebook::react {

NativeCalculatorModule::NativeCalculatorModule(std::shared_ptr<CallInvoker> jsInvoker)
  : NativeCalculatorModuleCxxSpec(std::move(jsInvoker)) {}

double NativeCalculatorModule::add(jsi::Runtime& rt, double a, double b) {
  return a + b;
}

double NativeCalculatorModule::subtract(jsi::Runtime& rt, double a, double b) {
  return a - b;
}

double NativeCalculatorModule::multiply(jsi::Runtime& rt, double a, double b) {
  return a * b;
}

double NativeCalculatorModule::division(jsi::Runtime& rt, double a, double b) {
  if (b == 0) {
    throw std::runtime_error("Divide by zero error");
  }
  return a / b;
}

} // namespace facebook::react
