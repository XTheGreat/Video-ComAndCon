<template>
  <div>
    <Navbar />
    <div class="max-w-5xl mx-auto p-6">
      <h1 class="text-3xl text-center mt-4">Video Converter</h1>

      <div class="flex justify-center mt-2">
        <p
          class="text-base px-4 py-2 rounded-lg bg-yellow-400 text-black shadow-md"
        >
          Convert your video to MP4, MP3, or other formats easily
        </p>
      </div>

      <div class="w-full flex items-center justify-center">
        <section
          @dragenter.prevent="onDragEnter"
          @dragleave.prevent="onDragLeave"
          @drop.prevent="onDrop"
          @dragover.prevent="onDragOver"
          class="w-4/5 h-[600px] bg-white border-4 border-dashed rounded-2xl flex flex-col px-8 py-6 relative transition-all cursor-pointer mt-8"
          :class="{
            'border-yellow-400 bg-yellow-50 shadow-2xl scale-[1.02]':
              isDragging,
            'border-gray-400 hover:border-gray-500': !isDragging,
          }"
        >
          <div
            v-if="isDragging"
            class="absolute inset-4 z-10 flex items-center justify-center rounded-xl bg-yellow-50/60 outline outline-2 outline-dashed outline-yellow-400 text-xl font-semibold text-yellow-700 pointer-events-none"
          >
            Drop your video here 👇
          </div>

          <div class="text-center text-gray-700 mb-6 max-w-md mx-auto">
            <p class="text-lg font-semibold">Drag & drop your video here</p>
            <p class="text-sm text-gray-500">or click below to select files</p>
          </div>
          <div
            v-if="!droppedFiles.length"
            class="flex-1 flex items-center justify-center text-gray-400 text-sm"
          >
            No files selected yet
          </div>

          <div
            class="flex-1 w-full overflow-y-auto mb-4"
            v-if="droppedFiles.length"
          >
            <ul class="text-sm">
              <li
                v-for="file in droppedFiles"
                :key="file.name"
                class="flex justify-between items-center py-2 border-b"
              >
                <span class="truncate max-w-[70%]">🎬 {{ file.name }}</span>
                <span class="text-gray-500">
                  {{ (file.size / 1024 / 1024).toFixed(2) }} MB
                </span>
              </li>
            </ul>
          </div>

          <div
            v-if="droppedFiles.length"
            class="w-full flex flex-col items-center gap-4 mt-6"
          >
            <p class="text-sm text-gray-600">
              {{ droppedFiles.length }} file(s) ready to convert.
            </p>
            <select
              v-model="selectedFormat"
              class="text-sm md:text-base h-12 px-4 bg-gray-900 text-white rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option disabled value="">Select output format</option>
              <option value="mp4">MP4</option>
              <option value="mp3">MP3 (Audio only)</option>
              <option value="webm">WEBM</option>
            </select>

            <button
              @click="startConvert"
              :disabled="!selectedFormat"
              :class="[
                'px-8 py-3 rounded-2xl text-lg font-semibold transition',
                selectedFormat
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed',
              ]"
            >
              Convert Video
            </button>
          </div>

          <div class="mt-6 flex justify-center">
            <div class="relative w-full max-w-xs">
              <button
                @click.stop="isOpen = !isOpen"
                class="w-full h-12 flex items-center justify-between px-5 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl shadow-lg transition active:scale-[0.98]"
              >
                <span class="flex items-center gap-2"> Upload Video </span>
                <span
                  :class="{ 'rotate-180': isOpen }"
                  class="transition-transform"
                >
                  ⌄
                </span>
              </button>

              <transition name="dropdown">
                <div
                  v-if="isOpen"
                  class="absolute top-full mt-1 w-full bg-gray-900 rounded-xl shadow-xl overflow-hidden text-white text-sm z-30"
                >
                  <button
                    @click="selectFromDevice"
                    class="w-full px-4 py-3 hover:bg-gray-800 text-left"
                  >
                    Upload from device
                  </button>

                  <button
                    @click="selectFromDrive"
                    class="w-full px-4 py-3 hover:bg-gray-800 text-left"
                  >
                    Upload from Drive
                  </button>
                </div>
              </transition>
            </div>
          </div>
          <input
            ref="fileInput"
            type="file"
            accept="video/*"
            class="hidden"
            @change="handleFiles"
          />

          <p class="text-xs text-center text-gray-500 mt-28">
            Maximum upload limit: 1GB
          </p>
        </section>
      </div>
    </div>
    <Footer />
  </div>
</template>
<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
const MAX_SIZE = 1024 * 1024 * 1024;
const selectedFormat = ref("");
const isOpen = ref(false);
const isDragging = ref(false);
const droppedFiles = ref([]);
const fileInput = ref(null);
const startConvert = () => {
  console.log({
    file: droppedFiles.value[0],
    format: selectedFormat.value,
  });
};

const triggerFileSelect = () => {
  if (!fileInput.value) return;
  fileInput.value.value = null;
  fileInput.value.click();
};

const selectFromDevice = () => {
  triggerFileSelect();
  isOpen.value = false;
};

const selectFromDrive = () => {
  alert("Drive upload coming soon");
  isOpen.value = false;
};

const onDragOver = (e) => {
  e.preventDefault();
  if (!isDragging.value) isDragging.value = true;
};

const onDragLeave = (e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) {
    isDragging.value = false;
  }
};
const onDrop = (e) => {
  isDragging.value = false;
  const files = e.dataTransfer.files;
  handleIncomingFiles(files);
};
const handleFiles = (e) => {
  handleIncomingFiles(e.target.files);
};
const handleIncomingFiles = (files) => {
  const allFiles = [...files];

  const videoFiles = allFiles.filter((f) => f.type.startsWith("video/"));
  if (!videoFiles.length) {
    alert("Only video files allowed");
    return;
  }
  const validVideos = videoFiles.filter((f) => f.size <= MAX_SIZE);

  if (!validVideos.length) {
    alert("Some videos exceed 1GB limit");
    return;
  }

  const uniqueVideos = validVideos.filter(
    (f) =>
      !droppedFiles.value.some(
        (existing) => existing.name === f.name && existing.size === f.size
      )
  );
  if (!uniqueVideos.length) {
    alert("This video is already added");
    return;
  }

  droppedFiles.value = [...droppedFiles.value, ...uniqueVideos];
};
const onDragEnter = () => {
  isDragging.value = true;
};
watch(droppedFiles, (files) => {
  console.log("FILES READY:", files);
});

watch(isDragging, (val) => {
  document.body.style.overflow = val ? "hidden" : "";
});

const handleDragEnd = () => {
  isDragging.value = false;
};
onMounted(() => {
  window.addEventListener("drop", handleDragEnd);
  window.addEventListener("dragend", handleDragEnd);
});

onBeforeUnmount(() => {
  window.removeEventListener("drop", handleDragEnd);
  window.removeEventListener("dragend", handleDragEnd);
  document.body.style.overflow = "";
});
</script>
