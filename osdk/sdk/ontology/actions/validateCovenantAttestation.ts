import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateCovenantAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adherentId: {
      displayName: 'AdherentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationVersion: {
      displayName: 'AttestationVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    covenantClause: {
      displayName: 'CovenantClause';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs validation gates on a covenant attestation to confirm it satisfies Charter Rider §2 requirements and sets isValid accordingly.
   */
  export interface Params {
    readonly adherentId: ActionParam.PrimitiveType<'string'>;

    readonly attestationVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly covenantClause: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs validation gates on a covenant attestation to confirm it satisfies Charter Rider §2 requirements and sets isValid accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateCovenantAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateCovenantAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs validation gates on a covenant attestation to confirm it satisfies Charter Rider §2 requirements and sets isValid accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adherentId
 * @param {ActionParam.PrimitiveType<"integer">} [attestationVersion]
 * @param {ActionParam.PrimitiveType<"string">} covenantClause
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateCovenantAttestation extends ActionDefinition<validateCovenantAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateCovenantAttestation';
    description: 'Runs validation gates on a covenant attestation to confirm it satisfies Charter Rider §2 requirements and sets isValid accordingly.';
    displayName: 'Validate Covenant Attestation';
    modifiedEntities: {
      CovenantAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: validateCovenantAttestation.ParamsDefinition;
    rid: 'ri.action.validate-covenant-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-covenant-attestation';

    signatures: validateCovenantAttestation.Signatures;
  };
  apiName: 'validateCovenantAttestation';
  type: 'action';
  unsanitizedApiName: 'validate-covenant-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateCovenantAttestation: validateCovenantAttestation = {
  apiName: 'validateCovenantAttestation',
  type: 'action',
  unsanitizedApiName: 'validate-covenant-attestation',
  osdkMetadata: $osdkMetadata,
};
