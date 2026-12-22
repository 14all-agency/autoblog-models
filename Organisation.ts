import { GenerationVersion, GenerationMigration } from "./Generation";
import { ObjectId } from 'bson';
import { z } from "zod";

export const ProductSortOrderResult = z.union([
  z.literal("UPDATED_FIRST"),
  z.literal("CREATED_FIRST"),
]).optional().nullable();

export type ProductSortOrder = z.infer<typeof ProductSortOrderResult>;

export const ShopifyConnectionResult = z.object({
  apiKey: z.string(),
  domain: z.string(),
  scopes: z.string().nullable().optional().describe("The scopes approved (comma seperated string)"),
  tokenMode: z
    .union([z.literal("NON_EXPIRING_OFFLINE"), z.literal("EXPIRING_OFFLINE")])
    .optional()
    .nullable(),
  accessTokenExpiresAt: z.date().optional().nullable(),
  refreshToken: z.string().optional().nullable(),
  refreshTokenExpiresAt: z.date().optional().nullable(),
  tokenGeneration: z.number().int().nonnegative().optional().nullable(),
  refreshLeaseId: z.string().optional().nullable(),
  refreshLeaseExpiresAt: z.date().optional().nullable(),
  lastRefreshedAt: z.date().optional().nullable(),
  reauthorizationRequiredAt: z.date().optional().nullable(),
  reauthorizationReason: z.string().optional().nullable(),
}).optional().nullable();

export type ShopifyConnection = z.infer<typeof ShopifyConnectionResult>;

export const ShopifyStatusResult = z.union([
  z.literal("ACTIVE"),
  z.literal("PENDING"),
  z.literal("INACTIVE"),
  z.literal("ERROR"),
]).optional().nullable();

export const OrganisationResult = z.object({
  _id: z.instanceof(ObjectId),
  generationVersion: GenerationVersion.optional(),
  generationUpgradeAccess: z.enum(["DEFAULT", "ENABLED", "DISABLED"]).optional(),
  generationRevision: z.number().int().nonnegative().optional(),
  generationMigration: GenerationMigration.optional(),
  generationActivatedAt: z.date().optional(),
  generationShopId: z.string().optional(),
  country: z.string().optional().nullable().describe("country of origin"),
  contactEmail: z.string().optional().nullable().describe("The email to contact for this org"),
  disabledNotifications: z.boolean().optional().nullable(),
  locale: z.string().optional().nullable().describe("shop locale / language"),
  reviewed: z.boolean().optional().nullable().describe("whether or not store has engaged with review element"),
  reviewSurface: z.string().optional().nullable().describe("where they left a review"),
  rating: z.number().optional().nullable().describe("rating score"),
  plan: z.string().optional().nullable().describe("shopify plan"),
  partnerDevelopment: z.boolean().optional().nullable().describe("Shopify partner development store"),
  website: z.string().optional().nullable().describe("website URL"),
  topics: z.array(z.string()).optional().nullable().describe("Suggested website topics"),
  settingsLastSynced: z.date().nullable().optional(),
  createdAt: z.date().nullable().optional(),
  productSortOrder: ProductSortOrderResult,
  ignoreLanguageChecks: z.boolean().optional().nullable(),
  ignoreLinkChecks: z.boolean().optional().nullable(),
  shopifyConnection: ShopifyConnectionResult,
  shopifyConnectionStatus: ShopifyStatusResult,
  shopCreatedAt: z.string().optional().nullable().describe("shop created at"),
  // Billing stuff
  billingPlanStatus: z.union([
    z.literal("INACTIVE"),
    z.literal("ACTIVE"),
  ]).optional().nullable(),
  billingSubscriptionId: z.string().optional().nullable(),
  billingPlanHandle: z.string().optional().nullable(),
  billingUpdatedAt: z.date().nullable().optional(),
});

export type OrganisationResultEntity = z.infer<typeof OrganisationResult>;

export const OrganisationModelSchema = z.object({
  id: z.string(),
  generationVersion: OrganisationResult.shape.generationVersion,
  generationRevision: OrganisationResult.shape.generationRevision,
  generationMigration: OrganisationResult.shape.generationMigration,
  generationActivatedAt: OrganisationResult.shape.generationActivatedAt,
  country: OrganisationResult.shape.country,
  contactEmail: OrganisationResult.shape.contactEmail,
  disabledNotifications: OrganisationResult.shape.disabledNotifications,
  locale: OrganisationResult.shape.locale,
  reviewed: OrganisationResult.shape.reviewed,
  reviewSurface: OrganisationResult.shape.reviewSurface,
  rating: OrganisationResult.shape.rating,
  plan: OrganisationResult.shape.plan,
  partnerDevelopment: OrganisationResult.shape.partnerDevelopment,
  website: OrganisationResult.shape.website,
  topics: OrganisationResult.shape.topics,
  shopifyConnection: OrganisationResult.shape.shopifyConnection,
  shopifyConnectionStatus: OrganisationResult.shape.shopifyConnectionStatus,
  productSortOrder: OrganisationResult.shape.productSortOrder,
  ignoreLanguageChecks: OrganisationResult.shape.ignoreLanguageChecks,
  ignoreLinkChecks: OrganisationResult.shape.ignoreLinkChecks,
  createdAt: OrganisationResult.shape.createdAt,
  shopCreatedAt: OrganisationResult.shape.shopCreatedAt,
  settingsLastSynced: OrganisationResult.shape.settingsLastSynced,
  shopifySite: z.string().nullable().optional(),
  billingPlanStatus: OrganisationResult.shape.billingPlanStatus,
  billingSubscriptionId: OrganisationResult.shape.billingSubscriptionId,
  billingPlanHandle: OrganisationResult.shape.billingPlanHandle,
  billingUpdatedAt: OrganisationResult.shape.billingUpdatedAt,
});

export type OrganisationModel = z.infer<typeof OrganisationModelSchema>;

export const OrganisationModel = {
  convertFromEntity(entity: OrganisationResultEntity, includeCredentials = false): OrganisationModel {
    if(includeCredentials) {
      console.log("includeCredentials IS TRUE")
    }

    const obj: OrganisationModel = {
      id: entity._id.toHexString(),
      generationVersion: entity.generationVersion,
      generationRevision: entity.generationRevision,
      generationMigration: entity.generationMigration,
      generationActivatedAt: entity.generationActivatedAt,
      country: entity.country || null,
      contactEmail: entity.contactEmail || null,
      disabledNotifications: entity.disabledNotifications || false,
      locale: entity.locale || null,
      reviewed: entity.reviewed || null,
      reviewSurface: entity.reviewSurface || null,
      rating: entity.rating || null,
      plan: entity.plan || null,
      partnerDevelopment: entity.partnerDevelopment ?? null,
      website: entity.website || null,
      topics: entity.topics || null,
      createdAt: new Date(entity.createdAt || new Date()),
      productSortOrder: entity.productSortOrder || "UPDATED_FIRST",
      ignoreLanguageChecks: entity.ignoreLanguageChecks || false,
      ignoreLinkChecks: entity.ignoreLinkChecks || false,
      shopCreatedAt: entity.shopCreatedAt || null,
      settingsLastSynced: entity.settingsLastSynced ? new Date(entity.settingsLastSynced || new Date()) : null,
      shopifyConnection: includeCredentials ? (entity.shopifyConnection || null) : null,
      shopifyConnectionStatus: entity.shopifyConnectionStatus || "INACTIVE",
      shopifySite: entity?.shopifyConnection?.domain || null,
      billingPlanStatus: entity.billingPlanStatus || "INACTIVE",
      billingSubscriptionId: entity.billingSubscriptionId || null,
      billingPlanHandle: entity.billingPlanHandle || null,
      billingUpdatedAt: entity.billingUpdatedAt ? new Date(entity.billingUpdatedAt || new Date()) : null,
    };
    return OrganisationModelSchema.parse(obj);
  },
};
