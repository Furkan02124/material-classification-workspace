export const tr = {
  translation: {
    app: {
      name: "Malzeme Sınıflandırma Çalışma Alanı",
    },

    navigation: {
      overview: "Genel Bakış",
      projects: "Projeler",
      history: "Geçmiş",
    },

    common: {
      retry: "Tekrar dene",
      genericError: "Bir şeyler ters gitti",
      clearFilters: "Filtreleri temizle",
      loading: "Yükleniyor...",
      viewAllProjects: "Tüm projeleri görüntüle",
    },

    dashboard: {
      title: "Genel Bakış",
      description:
        "Sınıflandırma ilerlemesini izleyin ve aktif fabrika projelerine devam edin.",
      overviewLabel: "Sınıflandırma özeti",
      findProject: "Proje bul",

      kpis: {
        totalProjects: "Toplam proje",
        activeProjects: "Aktif projeler",
        classificationProgress: "Sınıflandırma ilerlemesi",
        validationErrors: "Doğrulama hataları",
        currentlyActive: "{{count}} proje aktif",
        openWork: "Açık sınıflandırma çalışması",
        materialProgress: "{{classified}} / {{total}} malzeme",
        requireResolution: "Çözülmesi gerekiyor",
      },

      progress: {
        title: "Genel sınıflandırma ilerlemesi",
        description: "Tüm fabrika projelerindeki toplam ilerleme",
        classified: "Sınıflandırıldı",
        remaining: "Kalan",
        totalMaterials: "Toplam malzeme",
        savedDraft_one: "{{count}} kayıtlı taslak",
        savedDraft_other: "{{count}} kayıtlı taslak",
        validationError_one: "{{count}} doğrulama hatası",
        validationError_other: "{{count}} doğrulama hatası",
      },

      attention: {
        title: "İlgilenilmesi gereken projeler",
        description: "Taslaklara devam edin ve doğrulama sorunlarını çözün.",
        classificationProgress: "Sınıflandırma ilerlemesi",
        draftAvailable: "Taslak mevcut",
        continue: "Devam et",
        noProjects: "Şu anda ilgilenilmesi gereken proje yok.",
      },

      recent: {
        title: "Son onaylar",
        description: "En son tamamlanan sınıflandırma işlemleri",
        noEntries: "Henüz onaylanan bir sınıflandırma yok.",
        confirmed_one: "{{count}} malzeme {{name}} tarafından onaylandı",
        confirmed_other: "{{count}} malzeme {{name}} tarafından onaylandı",
        viewHistory: "Sınıflandırma geçmişini görüntüle",
      },
    },

    states: {
      dashboardLoading: "Panel yükleniyor...",
      dashboardErrorTitle: "Panel yüklenemedi",
      noProjectsTitle: "Proje bulunmuyor",
      noProjectsDescription:
        "Projeler kullanılabilir olduğunda burada görünecek.",
    },

    projects: {
      title: "Projeler",
      description:
        "Fabrika projelerini arayın ve malzeme sınıflandırma çalışma alanını açın.",

      filters: {
        searchLabel: "Proje ara",
        searchPlaceholder: "Proje adı, proje kimliği veya fabrikaya göre ara",
        statusLabel: "Durum",
        allStatuses: "Tüm durumlar",
        countryLabel: "Ülke",
        allCountries: "Tüm ülkeler",
      },

      statuses: {
        notStarted: "Başlanmadı",
        active: "Aktif",
        completed: "Tamamlandı",
        archived: "Arşivlendi",
      },

      table: {
        projectId: "Proje kimliği",
        projectName: "Proje adı",
        factory: "Fabrika",
        country: "Ülke",
        status: "Durum",
        progress: "İlerleme",
        errors: "Hatalar",
        lastUpdated: "Son güncelleme",
      },

      states: {
        loading: "Projeler yükleniyor...",
        errorTitle: "Projeler yüklenemedi",
        noProjectsTitle: "Proje bulunmuyor",
        noProjectsDescription:
          "Şu anda görüntülenecek fabrika projesi bulunmuyor.",
        noMatchesTitle: "Eşleşen proje bulunamadı",
        noMatchesDescription:
          "Filtreleri değiştirmeyi veya temizlemeyi deneyin.",
      },

      resultCount_one: "{{count}} proje bulundu",
      resultCount_other: "{{count}} proje bulundu",
    },
    materials: {
      categories: {
        mechanical: "Mekanik",
        electrical: "Elektrik",
        automation: "Otomasyon",
        safety: "Güvenlik",
        other: "Diğer",
        notAssigned: "Atanmadı",
      },

      statuses: {
        unclassified: "Sınıflandırılmadı",
        classified: "Sınıflandırıldı",
        inReview: "İncelemede",
        draft: "Taslak",
        rejected: "Reddedildi",
      },

      table: {
        materialNumber: "Malzeme numarası",
        description: "Açıklama",
        manufacturer: "Üretici",
        quantity: "Miktar",
        unit: "Birim",
        category: "Kategori",
        status: "Durum",
        comment: "Yorum",
        validation: "Doğrulama",
        lastUpdated: "Son güncelleme",
        ready: "Hazır",
      },

      validation: {
        categoryRequired: "Kategori zorunludur.",
        quantityPositive: "Miktar sıfırdan büyük olmalıdır.",
        commentTooLong: "Yorum 500 karakterden uzun olamaz.",
        rejectionCommentRequired: "Reddetme yorumu zorunludur.",
      },
    },

    workspace: {
      title: "Malzeme sınıflandırma",
      description: "{{projectId}} · {{factory}}, {{country}}",
      statusLabel: "Sınıflandırma durumu",

      states: {
        loading: "Malzeme çalışma alanı yükleniyor...",
        errorTitle: "Çalışma alanı yüklenemedi",
        fallbackError: "Çalışma alanı yüklenemedi.",
        noMaterialsTitle: "Malzeme bulunmuyor",
        noMaterialsDescription:
          "Bu projede sınıflandırılacak malzeme bulunmuyor.",
      },

      status: {
        material_one: "{{count}} malzeme",
        material_other: "{{count}} malzeme",
        validationError_one: "{{count}} doğrulama hatası",
        validationError_other: "{{count}} doğrulama hatası",
        unsavedChange_one: "{{count}} kaydedilmemiş değişiklik",
        unsavedChange_other: "{{count}} kaydedilmemiş değişiklik",
        allSaved: "Tüm değişiklikler kaydedildi",
        saving: "Kaydediliyor…",
        saveFailed: "Kayıt başarısız",
        lastSaved: "Son kayıt: {{time}}",
      },

      actions: {
        back: "Projelere dön",
        review: "Değişiklikleri incele",
        waitForSave: "Taslak kaydedilene kadar bekleyin.",
        resolveErrors: "İncelemeden önce tüm doğrulama hatalarını çözün.",
      },
    },
    notFound: {
      title: "Sayfa bulunamadı",
      description: "İstenen sayfa bulunamadı.",
      back: "Genel bakışa dön",
    },
    review: {
      title: "Sınıflandırmayı incele",

      description_one: "Onaylamadan önce {{count}} malzemeyi inceleyin.",

      description_other: "Onaylamadan önce {{count}} malzemeyi inceleyin.",

      noProject: "Proje seçilmedi.",
      back: "Sınıflandırmaya dön",
      confirm: "Sınıflandırmayı onayla",
      confirming: "Onaylanıyor…",

      modal: {
        title: "Sınıflandırmayı onayla",

        message_one:
          "{{count}} malzemeyi onaylamak üzeresiniz. Onaylanan malzemeler salt okunur olacak ve sınıflandırma geçmişine eklenecektir.",

        message_other:
          "{{count}} malzemeyi onaylamak üzeresiniz. Onaylanan malzemeler salt okunur olacak ve sınıflandırma geçmişine eklenecektir.",

        confirm: "Sınıflandırmayı onayla",
        cancel: "İptal",
      },

      error: "Sınıflandırma onaylanamadı.",
    },
    history: {
      title: "Sınıflandırma geçmişi",
      description:
        "Onaylanmış malzeme sınıflandırmalarını inceleyin ve sonuçlarını dışa aktarın.",

      filters: {
        projectId: "Proje kimliği",
        projectIdPlaceholder: "Örneğin PRJ-003",
        confirmedBy: "Onaylayan",
        confirmedByPlaceholder: "Kullanıcı adına göre ara",
      },

      table: {
        confirmedAt: "Onay zamanı",
        projectId: "Proje kimliği",
        projectName: "Proje adı",
        confirmedBy: "Onaylayan",
        materials: "Malzemeler",
        exportFile: "Dışa aktarma dosyası",
      },

      states: {
        loading: "Sınıflandırma geçmişi yükleniyor...",
        errorTitle: "Geçmiş yüklenemedi",

        noHistoryTitle: "Sınıflandırma geçmişi bulunmuyor",
        noHistoryDescription: "Onaylanan sınıflandırmalar burada görünecek.",

        noMatchesTitle: "Eşleşen geçmiş kaydı bulunamadı",
        noMatchesDescription:
          "Filtreleri değiştirmeyi veya temizlemeyi deneyin.",
      },

      resultCount_one: "{{count}} geçmiş kaydı",
      resultCount_other: "{{count}} geçmiş kaydı",

      export: {
        button: "XLSX dışa aktar",
        preparing: "Dışa aktarma hazırlanıyor…",
        error: "Excel dosyası oluşturulamadı.",

        fileName: "siniflandirma-gecmisi",

        historyWorksheet: "Sınıflandırma Geçmişi",
        informationWorksheet: "Dışa Aktarma Bilgileri",

        columns: {
          confirmedAt: "Onay Zamanı",
          projectId: "Proje Kimliği",
          projectName: "Proje Adı",
          confirmedBy: "Onaylayan",
          materialCount: "Malzeme Sayısı",
          exportFileName: "Dışa Aktarma Dosyası",
        },

        metadata: {
          property: "Özellik",
          value: "Değer",
          generatedAt: "Oluşturulma Zamanı",
          recordCount: "Kayıt Sayısı",
          projectFilter: "Proje Kimliği Filtresi",
          userFilter: "Onaylayan Filtresi",
          all: "Tümü",
        },
      },
    },
  },
} as const;
