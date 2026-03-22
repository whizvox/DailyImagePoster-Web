<template>
  <h1 class="mb-3">Create New Post</h1>
  <div class="flex gap-8">
    <!-- POST INFORMATION PANEL -->
    <div class="flex-1">
      <h2 class="text-end">Post Information</h2>
      <div class="formgroup">
        <label for="create-postnumber">Number</label>
        <div class="flex gap-1">
          <input
            type="text"
            id="create-postnumber"
            class="grow"
            v-model="postNumber"
            @change="validatePostNumber"
          />
          <button type="button">Insert Latest</button>
        </div>
        <div class="formerror" :class="numberError ? 'show' : null">
          {{ numberError ?? "no error" }}
        </div>
      </div>
      <div class="formgroup mt-3">
        <label for="create-title">Title</label>
        <div class="flex gap-1">
          <input
            type="text"
            id="create-title"
            class="grow"
            v-model="postTitle"
            @change="validateTitle"
          />
          <button type="button">Find Similar</button>
        </div>
        <div class="formerror" :class="titleError ? 'show' : null">
          {{ titleError ?? "no error" }}
        </div>
      </div>
      <div class="formgroup mt-3">
        <label for="create-artist">Artist</label>
        <div class="flex gap-1">
          <input
            type="text"
            id="create-artist"
            class="grow"
            v-model="postArtist"
            @change="validateArtist"
          />
          <button type="button">Find Similar</button>
        </div>
        <div class="formerror" :class="artistError ? 'show' : null">
          {{ artistError ?? "no error" }}
        </div>
      </div>
      <div class="formgroup mt-3">
        <label for="create-source">Source</label>
        <div class="flex gap-1">
          <input
            type="text"
            id="create-source"
            class="grow"
            v-model="postSource"
            @change="validateSource"
          />
          <button type="button">Find Similar</button>
        </div>
        <div class="formerror" :class="sourceError ? 'show' : null">
          {{ sourceError ?? "no error" }}
        </div>
      </div>
      <div class="flex gap-8">
        <div class="formgroup-check mt-3">
          <input type="checkbox" id="create-imagensfw" />
          <label for="create-imagensfw">Is Image NSFW?</label>
        </div>
        <div class="formgroup-check mt-3">
          <input type="checkbox" id="create-sourcensfw" />
          <label for="create-sourcensfw">Is Source NSFW?</label>
        </div>
      </div>
      <hr class="my-3" />
      <h2 class="text-end">Metadata</h2>
      <div class="formgroup">
        <label for="create-directsource">Direct Source</label>
        <div class="flex gap-1">
          <input type="text" id="create-directsource" class="grow" />
          <button type="button">Find Similar</button>
        </div>
      </div>
      <div class="formgroup mt-3">
        <label for="create-tags">Tags (comma separated)</label>
        <div class="flex gap-1">
          <input type="text" id="create-tags" class="grow" />
          <button type="button">Browse</button>
        </div>
      </div>
    </div>
    <!-- IMAGE PANEL -->
    <div class="flex-1 flex flex-col items-center">
      <div
        class="w-96 h-96 flex justify-center items-center imagecontainer"
        :class="isDragging ? 'dragging' : null"
        @drop="(e) => onImageDropped(e)"
        @dragover="(e) => setIsDragging(e)"
        @dragleave="(e) => setNotDragging(e)"
      >
        <div
          v-if="imageSource === null"
          class="w-full h-full flex justify-center items-center font-bold"
        >
          Drag an image here
        </div>
        <img v-if="imageSource !== null" :src="imageSource" class="max-w-full max-h-full" />
      </div>
      <div>{{ imageInfo }}</div>
      <div class="mt-3 text-center">
        <button type="button" :disabled="imageSource === null">Find Similar Images</button>
        <div class="flex gap-2 mt-2">
          <button type="button" :disabled="imageSource === null" @click="shrinkImage">
            Shrink Image
          </button>
          <button type="button" :disabled="imageSource === null" @click="upscaleImage">
            Upscale Image
          </button>
        </div>
      </div>
    </div>
  </div>
  <div class="flex justify-center mt-8 text-xl font-bold">
    <button type="button" :disabled="imageSource === null" @click="postImage">Post Image</button>
  </div>
</template>

<script setup lang="ts">
import api from "@/api";
import { toastStore } from "@/store/toast-store";
import { formatBytes, parsePostNumber } from "@/util";
import { Toast } from "@/util/toast";
import type { Ref } from "vue";
import { ref } from "vue";

const postNumber: Ref<string> = ref("");
const postTitle: Ref<string> = ref("");
const postArtist: Ref<string> = ref("");
const postSource: Ref<string> = ref("");
const imageFile: Ref<File | null> = ref(null);
const imageSource: Ref<string | null> = ref(null);
const imageId: Ref<string | null> = ref(null);
const imageInfo: Ref<string> = ref("(nothing)");
const isDragging: Ref<boolean> = ref(false);
const numberError: Ref<string | null> = ref(null);
const titleError: Ref<string | null> = ref(null);
const artistError: Ref<string | null> = ref(null);
const sourceError: Ref<string | null> = ref(null);

function validatePostNumber() {
  let postNum: [number, number] | null = null;
  if (postNumber.value.length === 0) {
    numberError.value = "Must specify a post number.";
  } else {
    postNum = parsePostNumber(postNumber.value);
    if (postNum === null) {
      numberError.value = "Invalid post number. Must be an integer or decimal ≥ 1.";
    }
  }
  if (postNum !== null) {
    const mainNum = postNum[0];
    const subNum = postNum[1];
    // TODO check for conflicts
    numberError.value = null;
    if (subNum === 0) {
      postNumber.value = `${mainNum}`;
    } else {
      postNumber.value = `${mainNum}.${subNum}`;
    }
  }
}

function validateNonBlankString(
  modelRef: Ref<string>,
  errorRef: Ref<string | null>,
  errorMessage: string = "Must not be blank.",
) {
  const cleanValue = modelRef.value.trim();
  if (cleanValue.length === 0) {
    errorRef.value = errorMessage;
  } else {
    errorRef.value = null;
  }
  if (cleanValue !== modelRef.value) {
    modelRef.value = cleanValue;
  }
}

function validateTitle() {
  validateNonBlankString(postTitle, titleError);
}

function validateArtist() {
  validateNonBlankString(postArtist, artistError);
}

function validateSource() {
  validateNonBlankString(postSource, sourceError);
}

function onImageDropped(e: DragEvent) {
  e.preventDefault();
  const droppedFiles = e.dataTransfer?.files;
  if (droppedFiles !== null && droppedFiles!.length > 0) {
    const file = droppedFiles!.item(0)!;
    if (file.size > 0) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target!.result!.toString()!;
        img.onload = () => {
          imageSource.value = img.src;
          imageInfo.value = `${img.width}x${img.height} px, ${formatBytes(file.size)}`;
          isDragging.value = false;
        };
      };
      reader.readAsDataURL(file);
      imageFile.value = file;
      if (imageId.value !== null) {
        api.toastify(async () => {
          await api.sendRequest("delete", `/image/${imageId.value}`);
          imageId.value = null;
        }, "Failed to delete old image");
      }
    }
  }
}

function setIsDragging(e: Event) {
  e.preventDefault();
  isDragging.value = true;
}

function setNotDragging(e: Event) {
  e.preventDefault();
  isDragging.value = false;
}

async function upscaleImage() {
  if (imageFile.value === null && imageId.value === null) {
    return;
  }
  api.toastify(async () => {
    // upload image if not already uploaded
    if (imageId.value === null) {
      const uploadToast = new Toast("Uploading image...", "", "info");
      toastStore.addToast(uploadToast);
      const data = new FormData();
      data.set("image", imageFile.value!);
      const uploadRes = await api.sendRequest("post", "/image", { data: data });
      imageId.value = uploadRes.data.data.id;
      imageFile.value = null;
      toastStore.removeToast(uploadToast);
    }
    const upscaleToast = new Toast("Upscaling image...", "", "info");
    toastStore.addToast(upscaleToast);
    const upscaleRes = await api.sendRequest("post", "/image/upscale", {
      data: { image: imageId.value! },
    });
    toastStore.removeToast(upscaleToast);
    const upscaleData = upscaleRes.data.data;
    toastStore.addToast(
      new Toast(
        "Image successfully upscaled",
        `Storage: ${upscaleData.storageDiff > 0 ? "+" : ""}${(upscaleData.storageDiff * 100).toFixed(1)}%, Size: ${upscaleData.sizeDiff > 0 ? "+" : ""}${(upscaleData.sizeDiff * 100).toFixed(1)}%`,
        "success",
      ),
    );
    imageSource.value = api.getApiUrl(`/image/${imageId.value}`);
    imageInfo.value = `${upscaleData.size.width}x${upscaleData.size.height} px, ${formatBytes(upscaleData.storage)}`;
  }, "Failed to upscale image");
}

async function shrinkImage() {
  if (imageFile.value === null && imageId.value === null) {
    return;
  }
  api.toastify(async () => {
    // upload image if not already uploaded
    if (imageId.value === null) {
      const uploadToast = new Toast("Uploading image...", "", "info");
      toastStore.addToast(uploadToast);
      const data = new FormData();
      data.set("image", imageFile.value!);
      const uploadRes = await api.sendRequest("post", "/image", { data: data });
      imageId.value = uploadRes.data.data.id;
      imageFile.value = null;
      toastStore.removeToast(uploadToast);
    }
    const shrinkToast = new Toast("Shrinking image...", "", "info");
    toastStore.addToast(shrinkToast);
    const shrinkRes = await api.sendRequest("post", "/image/shrink", {
      data: { image: imageId.value! },
    });
    toastStore.removeToast(shrinkToast);
    const shrinkData = shrinkRes.data.data;
    toastStore.addToast(
      new Toast(
        "Image successfully shrunk",
        `Storage: ${shrinkData.storageDiff > 0 ? "+" : ""}${(shrinkData.storageDiff * 100).toFixed(1)}%, Size: ${shrinkData.sizeDiff > 0 ? "+" : ""}${(shrinkData.sizeDiff * 100).toFixed(1)}%`,
        "success",
      ),
    );
    imageSource.value = api.getApiUrl(`/image/${imageId.value}`);
    imageInfo.value = `${shrinkData.size.width}x${shrinkData.size.height} px, ${formatBytes(shrinkData.storage)}`;
  }, "Failed to shrink image");
}

function postImage() {
  if (imageSource.value === null) {
    return;
  }
  validatePostNumber();
  validateTitle();
  validateArtist();
  validateSource();
  if (
    numberError.value !== null ||
    titleError.value !== null ||
    artistError.value !== null ||
    sourceError.value !== null
  ) {
    return;
  }
  alert("WIP");
}
</script>

<style scoped>
@reference "@/assets/main.css";

.imagecontainer > * {
  @apply border-2 border-priback;
}
.imagecontainer.dragging > * {
  @apply border-prihigh text-prihigh;
}
</style>
