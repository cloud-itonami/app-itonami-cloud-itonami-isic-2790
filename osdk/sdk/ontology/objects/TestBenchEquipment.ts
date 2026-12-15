import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { MaintenanceSchedule } from './MaintenanceSchedule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TestBenchEquipment {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentId'
    | 'executionMode'
    | 'governanceStatus'
    | 'instrumentType'
    | 'lastCalibratedAt'
    | 'nextDueAt'
    | 'operational'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly maintenanceSchedules: MaintenanceSchedule.ObjectSet;
    readonly productionBatches: ProductionBatch.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstrumentType'
     */
    readonly instrumentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NextDueAt'
     */
    readonly nextDueAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Operational'
     */
    readonly operational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TestBenchEquipment, TestBenchEquipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestBenchEquipment.Props = keyof TestBenchEquipment.Props,
  > = $Osdk.Instance<TestBenchEquipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestBenchEquipment.Props = keyof TestBenchEquipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TestBenchEquipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TestBenchEquipment';
  primaryKeyApiName: 'equipmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TestBenchEquipment.ObjectSet;
    props: TestBenchEquipment.Props;
    linksType: TestBenchEquipment.Links;
    strictProps: TestBenchEquipment.StrictProps;
    requiredProps: 'equipmentId';
    apiName: 'TestBenchEquipment';
    description: 'A megohmmeter or other test-bench instrument used for insulation-resistance and withstand testing of finished electrical units.';
    displayName: 'Test Bench Equipment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      maintenanceSchedules: $ObjectMetadata.Link<MaintenanceSchedule, true>;
      productionBatches: $ObjectMetadata.Link<ProductionBatch, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'equipmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstrumentType'
       */
      instrumentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NextDueAt'
       */
      nextDueAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Operational'
       */
      operational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TestBenchEquipment';
    status: 'ACTIVE';
    titleProperty: 'equipmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const TestBenchEquipment = {
  type: 'object',
  apiName: 'TestBenchEquipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'equipmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TestBenchEquipment',
  },
} satisfies TestBenchEquipment & { internalDoNotUseMetadata: { rid: string } } as TestBenchEquipment;
