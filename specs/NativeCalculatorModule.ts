import {TurboModule, TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
  multiply(a: number, b: number): number;
  division(a: number, b: number): number;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  'NativeCalculatorModule',
);
