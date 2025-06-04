class User < ApplicationRecord
  enum :role, {
    normal:       0,
    super_usuario: 1,
    admin:        2
  }

  validates :name, presence: true
  validates :rut, presence: true
  validates :role, presence: true

  # …
end
