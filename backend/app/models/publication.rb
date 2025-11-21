class Publication < ApplicationRecord
  belongs_to :user

  validates :title, presence: true
  validates :status, inclusion: { in: ["draft", "published"] }
end
