import { BaseApiCallCreateProps, BaseApiCallDeleteProps, BaseApiCallIndexProps, BaseApiCallMultiDeleteProps, BaseApiCallRestoreProps, BaseApiCallUpdateProps, BaseApiCallViewProps } from "@/interfaces/base";
import { DELETE, GET, PATCH, POST } from "./api"
import { OnlineStore } from "@/interfaces/online-store";
import { ENDPOINT } from "./endpoints";

export const index: BaseApiCallIndexProps = async (page, per_page, search, sort) => {
    return await GET(ENDPOINT.ONLINE_STORE, { page, per_page, search, sort });
}

export const master: BaseApiCallIndexProps = async (page, per_page, search, sort) => {
    return await GET(`${ENDPOINT.ONLINE_STORE}/master`, { page, per_page, search, sort });
}

export const store: BaseApiCallCreateProps<OnlineStore> = async (values) => {
    return await POST(ENDPOINT.ONLINE_STORE, values);
}

export const update: BaseApiCallUpdateProps<OnlineStore> = async (id, values) => {
    return await PATCH(`${ENDPOINT.ONLINE_STORE}/${id}`, values);
}

export const show: BaseApiCallViewProps = async (id) => {
    return await GET(`${ENDPOINT.ONLINE_STORE}/${id}`);
}

export const restore: BaseApiCallRestoreProps = async (id) => {
    return await POST(`${ENDPOINT.ONLINE_STORE}/${id}/restore`);
}

export const destroy: BaseApiCallDeleteProps = async (id) => {
    return await DELETE(`${ENDPOINT.ONLINE_STORE}/${id}`);
}

export const multiDestroy: BaseApiCallMultiDeleteProps = async (ids) => {
    return await DELETE(`${ENDPOINT.ONLINE_STORE}`, ids)
}

export const forceDestroy: BaseApiCallDeleteProps = async (id) => {
    return await DELETE(`${ENDPOINT.ONLINE_STORE}/${id}/force`);
}

export const multiForceDestroy: BaseApiCallMultiDeleteProps = async (ids) => {
    return await DELETE(`${ENDPOINT.ONLINE_STORE}/force`, ids)
}

export const refreshToken: BaseApiCallViewProps = async (id) => {
    return await POST(`marketplace-auth/refresh-token`, {'online_store_id': id});
}

export const connectUrl: BaseApiCallViewProps = async (id) => {
    return await POST(`marketplace-auth/connect-url`, {'online_store_id': id});
}
