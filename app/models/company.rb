class Company < ApplicationRecord
  validates :name, presence: true
  validates :rut, presence: true
end
