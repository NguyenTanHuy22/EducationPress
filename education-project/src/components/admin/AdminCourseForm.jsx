import { useState } from 'react'
import { getCategories } from '../../api/api_data.js'
import { getCourseImageUrl } from '../../utils/courseImageRegistry.js'
import { uploadCourseImageFile } from '../../utils/courseImageUpload.js'
import {
  addCurriculumModule,
  addLessonToModule,
  emptyCurriculum,
  getCourseCurriculum,
  normalizeCurriculum,
  removeCurriculumModule,
  removeLessonFromModule,
  updateCurriculumLesson,
  updateCurriculumModule,
} from '../../utils/courseCurriculum.js'

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition focus:border-primary'

const curriculumInputClass =
  'w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink outline-none transition focus:border-primary'

const smallBtn =
  'rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary'

function CourseImageUploadField(props) {
  const imageKey = props.imageKey
  const onImageKeyChange = props.onImageKeyChange
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const previewUrl = imageKey ? getCourseImageUrl(imageKey) : ''

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) {
      return
    }

    setUploading(true)
    setMessage('')
    setIsError(false)

    const result = await uploadCourseImageFile(file)

    setUploading(false)

    if (!result.ok) {
      setIsError(true)
      setMessage(result.message)
      return
    }

    onImageKeyChange(result.imageKey)
    setMessage(`Đã lưu: ${result.filename ?? result.imageKey} trong thư mục public/`)
    e.target.value = ''
  }

  return (
    <div className="md:col-span-2">
      <span className="mb-2 block text-sm font-medium text-ink">Ảnh khóa học</span>

      <div className="rounded-xl border border-line bg-canvas p-4">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt=""
            className="mb-4 aspect-4/3 w-full max-w-md rounded-lg object-cover"
          />
        ) : null}

        <p className="mb-3 text-sm text-muted">
          Ảnh hiện tại: <strong className="text-ink">{imageKey || '—'}</strong>
        </p>

        <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-primary bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-surface">
          {uploading ? 'Đang tải lên...' : 'Chọn ảnh từ máy'}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/jpg"
            className="sr-only"
            disabled={uploading}
            onChange={handleFileChange}
          />
        </label>

        {message ? (
          <p
            className={`mt-2 text-sm ${isError ? 'text-danger' : 'text-success'}`}
          >
            {message}
          </p>
        ) : null}
      </div>
    </div>
  )
}

function CurriculumEditorSection(props) {
  const curriculum = props.curriculum
  const onChange = props.onChange

  function setCurriculum(next) {
    onChange(next)
  }

  function handleIntroChange(value) {
    setCurriculum({ ...curriculum, intro: value })
  }

  function handleModuleField(moduleId, field, value) {
    setCurriculum(updateCurriculumModule(curriculum, moduleId, { [field]: value }))
  }

  function handleLessonField(moduleId, lessonId, field, value) {
    setCurriculum(
      updateCurriculumLesson(curriculum, moduleId, lessonId, { [field]: value }),
    )
  }

  return (
    <div className="space-y-6 rounded-xl border border-line bg-canvas/40 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-ink">Curriculum &amp; Bài học</h2>
          <p className="mt-1 text-sm text-muted">
            Quản lý chương, bài học và link video (YouTube embed URL).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={smallBtn}
            onClick={() => setCurriculum(addCurriculumModule(curriculum))}
          >
            + Thêm chương
          </button>
          <button
            type="button"
            className={smallBtn}
            onClick={() => setCurriculum(emptyCurriculum())}
          >
            Mẫu mặc định
          </button>
        </div>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">
          Giới thiệu curriculum
        </span>
        <textarea
          rows={3}
          value={curriculum.intro ?? ''}
          onChange={(e) => handleIntroChange(e.target.value)}
          className={curriculumInputClass}
          placeholder="Mô tả ngắn phần nội dung khóa học..."
        />
      </label>

      <div className="space-y-5">
        {(curriculum.modules ?? []).map((module, moduleIndex) => (
          <div
            key={module.id}
            className="overflow-hidden rounded-xl border border-line bg-surface"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-canvas/60 px-4 py-3">
              <p className="text-sm font-bold text-primary">
                Chương {moduleIndex + 1}
              </p>
              <button
                type="button"
                className="text-xs font-semibold text-danger hover:underline"
                onClick={() =>
                  setCurriculum(removeCurriculumModule(curriculum, module.id))
                }
              >
                Xóa chương
              </button>
            </div>

            <div className="grid gap-4 p-4 md:grid-cols-2">
              <label className="block md:col-span-2">
                <span className="mb-1 block text-xs font-medium text-muted">
                  Tên chương
                </span>
                <input
                  type="text"
                  value={module.title}
                  onChange={(e) =>
                    handleModuleField(module.id, 'title', e.target.value)
                  }
                  className={curriculumInputClass}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-muted">
                  Thời lượng chương
                </span>
                <input
                  type="text"
                  value={module.duration}
                  onChange={(e) =>
                    handleModuleField(module.id, 'duration', e.target.value)
                  }
                  className={curriculumInputClass}
                  placeholder="45 Mins"
                />
              </label>
            </div>

            <div className="space-y-3 border-t border-line px-4 py-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">
                  Bài học ({module.lessons?.length ?? 0})
                </p>
                <button
                  type="button"
                  className={smallBtn}
                  onClick={() =>
                    setCurriculum(addLessonToModule(curriculum, module.id))
                  }
                >
                  + Thêm bài học
                </button>
              </div>

              {(module.lessons ?? []).map((lesson, lessonIndex) => (
                <div
                  key={lesson.id}
                  className="rounded-lg border border-line/80 bg-canvas/30 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-muted">
                      Bài {lessonIndex + 1}
                    </span>
                    <button
                      type="button"
                      className="text-xs font-semibold text-danger hover:underline"
                      onClick={() =>
                        setCurriculum(
                          removeLessonFromModule(
                            curriculum,
                            module.id,
                            lesson.id,
                          ),
                        )
                      }
                    >
                      Xóa
                    </button>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <label className="block md:col-span-2">
                      <span className="mb-1 block text-xs font-medium text-muted">
                        Tiêu đề bài học
                      </span>
                      <input
                        type="text"
                        value={lesson.title}
                        onChange={(e) =>
                          handleLessonField(
                            module.id,
                            lesson.id,
                            'title',
                            e.target.value,
                          )
                        }
                        className={curriculumInputClass}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-xs font-medium text-muted">
                        Thời lượng
                      </span>
                      <input
                        type="text"
                        value={lesson.duration}
                        onChange={(e) =>
                          handleLessonField(
                            module.id,
                            lesson.id,
                            'duration',
                            e.target.value,
                          )
                        }
                        className={curriculumInputClass}
                        placeholder="12:30"
                      />
                    </label>

                    <label className="block md:col-span-2">
                      <span className="mb-1 block text-xs font-medium text-muted">
                        Link video (YouTube embed)
                      </span>
                      <input
                        type="url"
                        value={lesson.videoUrl ?? ''}
                        onChange={(e) =>
                          handleLessonField(
                            module.id,
                            lesson.id,
                            'videoUrl',
                            e.target.value,
                          )
                        }
                        className={curriculumInputClass}
                        placeholder="https://www.youtube.com/embed/..."
                      />
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={Boolean(lesson.hasPreview)}
                        onChange={(e) =>
                          handleLessonField(
                            module.id,
                            lesson.id,
                            'hasPreview',
                            e.target.checked,
                          )
                        }
                        className="h-4 w-4 accent-primary"
                      />
                      <span className="text-xs font-medium text-ink">
                        Cho xem preview (chưa đăng ký)
                      </span>
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={Boolean(lesson.isLocked)}
                        onChange={(e) =>
                          handleLessonField(
                            module.id,
                            lesson.id,
                            'isLocked',
                            e.target.checked,
                          )
                        }
                        className="h-4 w-4 accent-primary"
                      />
                      <span className="text-xs font-medium text-ink">
                        Khóa bài (hiện ổ khóa trên trang công khai)
                      </span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AdminCourseForm(props) {
  const values = props.values
  const onChange = props.onChange
  const onSubmit = props.onSubmit
  const submitLabel = props.submitLabel
  const categories = getCategories()

  function handleFieldChange(field, value) {
    onChange({ ...values, [field]: value })
  }

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink">Tiêu đề*</span>
          <input
            type="text"
            required
            value={values.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink">Mô tả</span>
          <textarea
            rows={4}
            value={values.description}
            onChange={(e) => handleFieldChange('description', e.target.value)}
            className={inputClass}
            placeholder="Nội dung, giới thiệu khóa học..."
          />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink">Mục tiêu</span>
          <textarea
            rows={3}
            value={values.objectives}
            onChange={(e) => handleFieldChange('objectives', e.target.value)}
            className={inputClass}
            placeholder="Học viên sẽ đạt được..."
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Danh mục*</span>
          <select
            required
            value={values.categoryId}
            onChange={(e) => handleFieldChange('categoryId', e.target.value)}
            className={inputClass}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>

        <CourseImageUploadField
          imageKey={values.imageKey}
          onImageKeyChange={(key) => handleFieldChange('imageKey', key)}
        />

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Thời lượng</span>
          <input
            type="text"
            value={values.duration}
            onChange={(e) => handleFieldChange('duration', e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Số học viên</span>
          <input
            type="number"
            min="0"
            value={values.studentCount}
            onChange={(e) => handleFieldChange('studentCount', e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Giá gốc</span>
          <input
            type="text"
            value={values.originalPrice}
            onChange={(e) => handleFieldChange('originalPrice', e.target.value)}
            className={inputClass}
            placeholder="nhập giá"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Giá hiện tại*</span>
          <input
            type="text"
            required
            value={values.currentPrice}
            onChange={(e) => handleFieldChange('currentPrice', e.target.value)}
            className={inputClass}
            placeholder="Free hoặc $49.0"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Cấp độ</span>
          <select
            value={values.level}
            onChange={(e) => handleFieldChange('level', e.target.value)}
            className={inputClass}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermidiate</option>
            <option value="expert">Expert</option>
            <option value="all">All levels</option>
          </select>
        </label>

        <label className="flex items-center gap-3 pt-8">
          <input
            type="checkbox"
            checked={values.isFeatured}
            onChange={(e) => handleFieldChange('isFeatured', e.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          <span className="text-sm font-medium text-ink">Hiển thị ở Featured Courses</span>
        </label>
      </div>

      <CurriculumEditorSection
        curriculum={values.curriculum}
        onChange={(curriculum) => handleFieldChange('curriculum', curriculum)}
      />

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-primary px-8">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export function emptyCourseFormValues() {
  return {
    title: '',
    description: '',
    objectives: '',
    categoryId: '1',
    imageKey: 'featuredcourses_img01',
    duration: '2 Weeks',
    studentCount: '0',
    originalPrice: '',
    currentPrice: 'Free',
    level: 'beginner',
    isFeatured: false,
    reviewStars: '5',
    lessonCount: '20',
    quizCount: '3',
    curriculum: emptyCurriculum(),
  }
}

export function courseToFormValues(course) {
  const curriculum = getCourseCurriculum(course)

  return {
    title: course.title ?? '',
    description: course.description ?? '',
    objectives: course.objectives ?? '',
    categoryId: String(course.categoryId ?? 1),
    imageKey: course.imageKey ?? 'featuredcourses_img01',
    duration: course.duration ?? '2 Weeks',
    studentCount: String(course.studentCount ?? 0),
    originalPrice: course.originalPrice ?? '',
    currentPrice: course.currentPrice ?? 'Free',
    level: course.level ?? 'beginner',
    isFeatured: Boolean(course.isFeatured),
    reviewStars: String(course.reviewStars ?? 5),
    lessonCount: String(course.lessonCount ?? 20),
    quizCount: String(course.quizCount ?? 3),
    curriculum: normalizeCurriculum(curriculum, course),
  }
}
